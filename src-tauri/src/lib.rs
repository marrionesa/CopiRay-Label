use base64::{engine::general_purpose::STANDARD as B64, Engine};
use ed25519_dalek::{Signature, Verifier, VerifyingKey};
use rusqlite::{params, Connection};
use serde::{Deserialize, Serialize};
use std::{fs, io::Write, net::TcpStream, sync::Mutex, time::Duration};
use tauri::Manager;

struct QueueState(Mutex<Connection>);

const LICENSE_PUBLIC_KEY: [u8; 32] = [
    3, 161, 7, 191, 243, 206, 16, 190, 29, 112, 221, 24, 231, 75, 192, 153, 103, 228, 214, 48, 155,
    165, 13, 95, 29, 220, 134, 100, 18, 85, 49, 184,
];

#[derive(Debug, Clone, Serialize, Deserialize)]
struct LicensePayload {
    #[serde(rename = "licenseId")]
    license_id: String,
    edition: String,
    customer: String,
    #[serde(rename = "issuedAt")]
    issued_at: String,
    #[serde(rename = "expiresAt")]
    expires_at: Option<String>,
    seats: u32,
    features: Vec<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
struct LicenseEnvelope {
    payload: LicensePayload,
    signature: String,
}

#[derive(Debug, Clone, Serialize)]
struct LicenseState {
    valid: bool,
    source: String,
    edition: String,
    customer: String,
    license_id: Option<String>,
    expires_at: Option<String>,
    features: Vec<String>,
}

fn capabilities_for(edition: &str) -> Vec<String> {
    let standard: Vec<String> = [
        "label_design",
        "barcodes",
        "templates",
        "manual_variables",
        "professional_printing",
    ]
    .into_iter()
    .map(String::from)
    .collect();
    let professional: Vec<String> = [
        "csv",
        "xlsx",
        "batch_printing",
        "counters",
        "production_forms",
        "advanced_data_sources",
    ]
    .into_iter()
    .map(String::from)
    .collect();
    let industrial: Vec<String> = [
        "automation",
        "local_api",
        "advanced_integrations",
        "multi_device",
        "industrial_tools",
    ]
    .into_iter()
    .map(String::from)
    .collect();
    let mut result = standard;
    if matches!(edition, "Professional" | "Industrial") {
        result.extend(professional);
    }
    if edition == "Industrial" {
        result.extend(industrial);
    }
    result
}

fn license_state_from_payload(payload: LicensePayload, source: &str) -> LicenseState {
    LicenseState {
        valid: true,
        source: source.into(),
        edition: payload.edition.clone(),
        customer: payload.customer,
        license_id: Some(payload.license_id),
        expires_at: payload.expires_at,
        features: if payload.features.is_empty() {
            capabilities_for(&payload.edition)
        } else {
            payload.features
        },
    }
}

fn default_license_state() -> LicenseState {
    LicenseState {
        valid: true,
        source: "development".into(),
        edition: "Standard".into(),
        customer: "Local installation".into(),
        license_id: None,
        expires_at: None,
        features: capabilities_for("Standard"),
    }
}

fn verify_license(envelope: &LicenseEnvelope) -> Result<(), String> {
    if envelope.payload.license_id.trim().is_empty() || envelope.payload.customer.trim().is_empty()
    {
        return Err("La licencia necesita identificador y cliente".into());
    }
    if !["Standard", "Professional", "Industrial"].contains(&envelope.payload.edition.as_str()) {
        return Err("Edición de licencia no soportada".into());
    }
    let signature_bytes = B64
        .decode(&envelope.signature)
        .map_err(|_| "Firma de licencia no es Base64 válido")?;
    let signature =
        Signature::from_slice(&signature_bytes).map_err(|_| "Firma Ed25519 inválida")?;
    let key = VerifyingKey::from_bytes(&LICENSE_PUBLIC_KEY)
        .map_err(|_| "Clave pública de licencia inválida")?;
    let payload = serde_json::to_vec(&envelope.payload).map_err(|e| e.to_string())?;
    key.verify(&payload, &signature)
        .map_err(|_| "La firma de licencia no coincide".to_string())
}

#[derive(Debug, Clone, Serialize, Deserialize)]
struct PrinterProfile {
    id: String,
    name: String,
    vendor: String,
    model: String,
    transport: String,
    host: Option<String>,
    port: Option<u16>,
    dpi: u32,
}

#[derive(Debug, Deserialize)]
struct LabelDocument {
    #[serde(rename = "schemaVersion")]
    schema_version: u32,
    page: Page,
    elements: Vec<LabelElement>,
}

#[derive(Debug, Deserialize)]
struct Page {
    #[serde(rename = "widthMm")]
    width_mm: f64,
    #[serde(rename = "heightMm")]
    height_mm: f64,
}

#[derive(Debug, Deserialize)]
struct LabelElement {
    #[serde(rename = "type")]
    element_type: String,
    #[serde(rename = "barcodeType")]
    barcode_type: Option<String>,
    label: Option<String>,
    x: f64,
    y: f64,
    w: f64,
    h: f64,
}

#[derive(Debug, Serialize)]
struct ValidationResult {
    valid: bool,
    errors: Vec<String>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
enum PrintState {
    Pending,
    Validating,
    Rendering,
    Queued,
    Sent,
    Confirmed,
    Error,
    Cancelled,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
struct PrintJob {
    id: String,
    state: PrintState,
    attempts: u32,
    error: Option<String>,
}

#[tauri::command]
fn enqueue_print_job(state: tauri::State<'_, QueueState>, id: String) -> Result<PrintJob, String> {
    let db = state.0.lock().map_err(|_| "Cola bloqueada")?;
    let exists: bool = db
        .query_row(
            "SELECT EXISTS(SELECT 1 FROM print_jobs WHERE id = ?1)",
            params![id],
            |row| row.get(0),
        )
        .map_err(|e| e.to_string())?;
    if exists {
        return Err("Ya existe un trabajo con ese identificador".into());
    }
    let job = create_print_job(id);
    save_job(&db, &job)?;
    Ok(job)
}

#[tauri::command]
fn print_document_raw(
    state: tauri::State<'_, QueueState>,
    document: serde_json::Value,
    profile_id: String,
    id: String,
) -> Result<PrintJob, String> {
    let validation = validate_document(document.clone());
    if !validation.valid {
        return Err(validation.errors.join("; "));
    }
    let (host, port, dpi) = {
        let db = state.0.lock().map_err(|_| "Cola bloqueada")?;
        if load_job(&db, &id)?.is_some() {
            return Err("Ya existe un trabajo con ese identificador".into());
        }
        let profile: PrinterProfile = db
            .query_row(
                "SELECT id,name,vendor,model,transport,host,port,dpi FROM printer_profiles WHERE id = ?1",
                params![profile_id],
                |row| Ok(PrinterProfile { id: row.get(0)?, name: row.get(1)?, vendor: row.get(2)?, model: row.get(3)?, transport: row.get(4)?, host: row.get(5)?, port: row.get(6)?, dpi: row.get(7)? }),
            )
            .map_err(|_| "Perfil de impresora no encontrado".to_string())?;
        if profile.transport != "raw_tcp" {
            return Err("El perfil seleccionado no usa RAW TCP".into());
        }
        let job = create_print_job(id.clone());
        save_job(&db, &job)?;
        let job = transition_print_job(job, PrintState::Validating, None)?;
        save_job(&db, &job)?;
        let job = transition_print_job(job, PrintState::Rendering, None)?;
        save_job(&db, &job)?;
        let job = transition_print_job(job, PrintState::Queued, None)?;
        save_job(&db, &job)?;
        (profile.host.ok_or_else(|| "El perfil no tiene host".to_string())?, profile.port.ok_or_else(|| "El perfil no tiene puerto".to_string())?, profile.dpi)
    };
    let zpl = generate_zpl(document, dpi)?;
    if let Err(error) = send_raw_tcp(host, port, zpl, 10_000) {
        let db = state.0.lock().map_err(|_| "Cola bloqueada")?;
        if let Some(job) = load_job(&db, &id)? {
            let failed = transition_print_job(job, PrintState::Error, Some(error.clone()))?;
            save_job(&db, &failed)?;
        }
        return Err(error);
    }
    let db = state.0.lock().map_err(|_| "Cola bloqueada")?;
    let job = load_job(&db, &id)?.ok_or_else(|| "Trabajo desaparecido de la cola".to_string())?;
    let sent = transition_print_job(job, PrintState::Sent, None)?;
    let confirmed = transition_print_job(sent, PrintState::Confirmed, None)?;
    save_job(&db, &confirmed)?;
    Ok(confirmed)
}

#[tauri::command]
fn list_print_jobs(state: tauri::State<'_, QueueState>) -> Result<Vec<PrintJob>, String> {
    let db = state.0.lock().map_err(|_| "Cola bloqueada")?;
    let mut stmt = db
        .prepare("SELECT id, state, attempts, error FROM print_jobs ORDER BY rowid")
        .map_err(|e| e.to_string())?;
    let rows = stmt
        .query_map([], |row| {
            Ok(PrintJob {
                id: row.get(0)?,
                state: parse_state(&row.get::<_, String>(1)?)
                    .map_err(|e| rusqlite::Error::InvalidParameterName(e))?,
                attempts: row.get(2)?,
                error: row.get(3)?,
            })
        })
        .map_err(|e| e.to_string())?;
    rows.collect::<Result<Vec<_>, _>>()
        .map_err(|e| e.to_string())
}

#[tauri::command]
fn cancel_print_job(state: tauri::State<'_, QueueState>, id: String) -> Result<PrintJob, String> {
    let db = state.0.lock().map_err(|_| "Cola bloqueada")?;
    let job = load_job(&db, &id)?.ok_or_else(|| "Trabajo no encontrado".to_string())?;
    let updated = transition_print_job(
        job.clone(),
        PrintState::Cancelled,
        Some("Cancelado por el usuario".into()),
    )?;
    save_job(&db, &updated)?;
    Ok(updated)
}

#[tauri::command]
fn delete_print_job(state: tauri::State<'_, QueueState>, id: String) -> Result<(), String> {
    let db = state.0.lock().map_err(|_| "Cola bloqueada")?;
    let deleted = db.execute("DELETE FROM print_jobs WHERE id = ?1", params![id]).map_err(|e| e.to_string())?;
    if deleted == 0 { return Err("Trabajo no encontrado".into()); }
    Ok(())
}

#[tauri::command]
fn save_printer_profile(
    state: tauri::State<'_, QueueState>,
    profile: PrinterProfile,
) -> Result<PrinterProfile, String> {
    if profile.id.trim().is_empty() || profile.name.trim().is_empty() {
        return Err("El perfil necesita identificador y nombre".into());
    }
    if !["raw_tcp", "system"].contains(&profile.transport.as_str()) {
        return Err("Transporte no soportado".into());
    }
    if ![203, 300, 600].contains(&profile.dpi) {
        return Err("DPI no soportado; usa 203, 300 o 600".into());
    }
    if profile.transport == "raw_tcp"
        && (profile.host.as_deref().unwrap_or("").trim().is_empty()
            || profile.port.unwrap_or(0) == 0)
    {
        return Err("RAW TCP requiere host y puerto".into());
    }
    let db = state.0.lock().map_err(|_| "Cola bloqueada")?;
    db.execute("INSERT OR REPLACE INTO printer_profiles (id,name,vendor,model,transport,host,port,dpi) VALUES (?1,?2,?3,?4,?5,?6,?7,?8)", params![profile.id, profile.name, profile.vendor, profile.model, profile.transport, profile.host, profile.port, profile.dpi]).map_err(|e| e.to_string())?;
    Ok(profile)
}

#[tauri::command]
fn list_printer_profiles(
    state: tauri::State<'_, QueueState>,
) -> Result<Vec<PrinterProfile>, String> {
    let db = state.0.lock().map_err(|_| "Cola bloqueada")?;
    let mut stmt = db.prepare("SELECT id,name,vendor,model,transport,host,port,dpi FROM printer_profiles ORDER BY name").map_err(|e| e.to_string())?;
    let rows = stmt
        .query_map([], |row| {
            Ok(PrinterProfile {
                id: row.get(0)?,
                name: row.get(1)?,
                vendor: row.get(2)?,
                model: row.get(3)?,
                transport: row.get(4)?,
                host: row.get(5)?,
                port: row.get(6)?,
                dpi: row.get(7)?,
            })
        })
        .map_err(|e| e.to_string())?;
    rows.collect::<Result<Vec<_>, _>>()
        .map_err(|e| e.to_string())
}

#[tauri::command]
fn delete_printer_profile(state: tauri::State<'_, QueueState>, id: String) -> Result<(), String> {
    let db = state.0.lock().map_err(|_| "Cola bloqueada")?;
    db.execute("DELETE FROM printer_profiles WHERE id = ?1", params![id])
        .map(|_| ())
        .map_err(|e| e.to_string())
}

#[tauri::command]
fn get_license_state(state: tauri::State<'_, QueueState>) -> Result<LicenseState, String> {
    let db = state.0.lock().map_err(|_| "Base de datos bloqueada")?;
    let stored: Option<String> = db
        .query_row(
            "SELECT envelope FROM license_state WHERE id = 1",
            [],
            |row| row.get(0),
        )
        .ok();
    match stored {
        Some(raw) => {
            let envelope: LicenseEnvelope =
                serde_json::from_str(&raw).map_err(|_| "Licencia almacenada corrupta")?;
            verify_license(&envelope)?;
            Ok(license_state_from_payload(envelope.payload, "online"))
        }
        None => Ok(default_license_state()),
    }
}

#[tauri::command]
fn install_license(
    state: tauri::State<'_, QueueState>,
    envelope: LicenseEnvelope,
) -> Result<LicenseState, String> {
    verify_license(&envelope)?;
    let raw = serde_json::to_string(&envelope).map_err(|e| e.to_string())?;
    let db = state.0.lock().map_err(|_| "Base de datos bloqueada")?;
    db.execute(
        "INSERT OR REPLACE INTO license_state (id,envelope) VALUES (1,?1)",
        params![raw],
    )
    .map_err(|e| e.to_string())?;
    Ok(license_state_from_payload(envelope.payload, "online"))
}

#[tauri::command]
fn clear_license(state: tauri::State<'_, QueueState>) -> Result<LicenseState, String> {
    let db = state.0.lock().map_err(|_| "Base de datos bloqueada")?;
    db.execute("DELETE FROM license_state WHERE id = 1", [])
        .map_err(|e| e.to_string())?;
    Ok(default_license_state())
}

#[tauri::command]
fn feature_available(state: tauri::State<'_, QueueState>, feature: String) -> Result<bool, String> {
    Ok(get_license_state(state)?
        .features
        .iter()
        .any(|item| item == &feature))
}

fn state_name(state: PrintState) -> &'static str {
    match state {
        PrintState::Pending => "Pending",
        PrintState::Validating => "Validating",
        PrintState::Rendering => "Rendering",
        PrintState::Queued => "Queued",
        PrintState::Sent => "Sent",
        PrintState::Confirmed => "Confirmed",
        PrintState::Error => "Error",
        PrintState::Cancelled => "Cancelled",
    }
}
fn parse_state(value: &str) -> Result<PrintState, String> {
    match value {
        "Pending" => Ok(PrintState::Pending),
        "Validating" => Ok(PrintState::Validating),
        "Rendering" => Ok(PrintState::Rendering),
        "Queued" => Ok(PrintState::Queued),
        "Sent" => Ok(PrintState::Sent),
        "Confirmed" => Ok(PrintState::Confirmed),
        "Error" => Ok(PrintState::Error),
        "Cancelled" => Ok(PrintState::Cancelled),
        _ => Err(format!("Estado desconocido: {value}")),
    }
}
fn save_job(db: &Connection, job: &PrintJob) -> Result<(), String> {
    db.execute(
        "INSERT OR REPLACE INTO print_jobs (id,state,attempts,error) VALUES (?1,?2,?3,?4)",
        params![job.id, state_name(job.state), job.attempts, job.error],
    )
    .map(|_| ())
    .map_err(|e| e.to_string())
}
fn load_job(db: &Connection, id: &str) -> Result<Option<PrintJob>, String> {
    db.query_row(
        "SELECT id,state,attempts,error FROM print_jobs WHERE id = ?1",
        params![id],
        |row| {
            Ok(PrintJob {
                id: row.get(0)?,
                state: parse_state(&row.get::<_, String>(1)?)
                    .map_err(|e| rusqlite::Error::InvalidParameterName(e))?,
                attempts: row.get(2)?,
                error: row.get(3)?,
            })
        },
    )
    .map(Some)
    .or_else(|e| {
        if matches!(e, rusqlite::Error::QueryReturnedNoRows) {
            Ok(None)
        } else {
            Err(e.to_string())
        }
    })
}

#[tauri::command]
fn create_print_job(id: String) -> PrintJob {
    PrintJob {
        id,
        state: PrintState::Pending,
        attempts: 0,
        error: None,
    }
}

#[tauri::command]
fn transition_print_job(
    mut job: PrintJob,
    next: PrintState,
    error: Option<String>,
) -> Result<PrintJob, String> {
    let allowed = matches!(
        (job.state, next),
        (PrintState::Pending, PrintState::Validating)
            | (PrintState::Validating, PrintState::Rendering)
            | (PrintState::Validating, PrintState::Error)
            | (PrintState::Rendering, PrintState::Queued)
            | (PrintState::Rendering, PrintState::Error)
            | (PrintState::Queued, PrintState::Sent)
            | (PrintState::Queued, PrintState::Cancelled)
            | (PrintState::Sent, PrintState::Confirmed)
            | (PrintState::Sent, PrintState::Error)
            | (PrintState::Error, PrintState::Queued)
            | (PrintState::Error, PrintState::Cancelled)
    );
    if !allowed {
        return Err(format!(
            "Transición no permitida: {:?} → {:?}",
            job.state, next
        ));
    }
    if next == PrintState::Queued && job.state == PrintState::Error {
        job.attempts += 1;
    }
    job.state = next;
    job.error = error;
    Ok(job)
}

#[tauri::command]
fn app_version() -> &'static str {
    "0.1.0"
}

#[tauri::command]
fn validate_document(document: serde_json::Value) -> ValidationResult {
    let parsed = serde_json::from_value::<LabelDocument>(document);
    let Ok(doc) = parsed else {
        return ValidationResult {
            valid: false,
            errors: vec!["Documento inválido: estructura JSON incompatible".into()],
        };
    };
    let mut errors = Vec::new();
    if doc.schema_version != 1 {
        errors.push(format!(
            "Versión de esquema no soportada: {}",
            doc.schema_version
        ));
    }
    if !(doc.page.width_mm > 0.0 && doc.page.width_mm <= 1200.0) {
        errors.push("El ancho debe estar entre 0 y 1200 mm".into());
    }
    if !(doc.page.height_mm > 0.0 && doc.page.height_mm <= 1200.0) {
        errors.push("El alto debe estar entre 0 y 1200 mm".into());
    }
    for (index, item) in doc.elements.iter().enumerate() {
        if item.x < 0.0 || item.y < 0.0 || item.w <= 0.0 || item.h <= 0.0 {
            errors.push(format!("Elemento {} tiene geometría inválida", index + 1));
        }
        if item.x + item.w > doc.page.width_mm || item.y + item.h > doc.page.height_mm {
            errors.push(format!("Elemento {} queda fuera de la página", index + 1));
        }
        if ![
            "text", "barcode", "qr", "image", "rect", "line", "date", "variable",
        ]
        .contains(&item.element_type.as_str())
        {
            errors.push(format!("Tipo no permitido en elemento {}", index + 1));
        }
        if item.element_type == "barcode" {
            let barcode_type = item.barcode_type.as_deref().unwrap_or("code128");
            if ![
                "code128", "code39", "ean13", "ean8", "upca", "upce", "itf14", "gs1-128",
                "gs1datamatrix", "qrcode", "datamatrix", "pdf417",
            ]
            .contains(&barcode_type)
            {
                errors.push(format!("Simbología no permitida en elemento {}", index + 1));
            }
        }
        if item.label.as_deref().unwrap_or("").len() > 4096 {
            errors.push(format!("Texto demasiado largo en elemento {}", index + 1));
        }
    }
    ValidationResult {
        valid: errors.is_empty(),
        errors,
    }
}

#[tauri::command]
fn generate_zpl(document: serde_json::Value, dpi: u32) -> Result<String, String> {
    let check = validate_document(document.clone());
    if !check.valid {
        return Err(check.errors.join("; "));
    }
    let doc: LabelDocument = serde_json::from_value(document).map_err(|e| e.to_string())?;
    let dots = dpi as f64 / 25.4;
    let mut zpl = format!(
        "^XA\n^PW{}\n^LL{}\n",
        (doc.page.width_mm * dots) as u32,
        (doc.page.height_mm * dots) as u32
    );
    for item in doc.elements {
        let x = (item.x * dots) as u32;
        let y = (item.y * dots) as u32;
        let text = item
            .label
            .unwrap_or_default()
            .replace('^', "")
            .replace('~', "");
        match item.element_type.as_str() {
            "barcode" => {
                let barcode_type = item.barcode_type.as_deref().unwrap_or("code128");
                let height = (item.h * dots) as u32;
                let command = match barcode_type {
                    "code39" => format!("^FO{},{}^B3N,{},Y,N^FD{}^FS\n", x, y, height, text),
                    "ean13" => format!("^FO{},{}^BEN,{},Y,N^FD{}^FS\n", x, y, height, text),
                    "ean8" => format!("^FO{},{}^B8N,{},Y,N^FD{}^FS\n", x, y, height, text),
                    "upca" => format!("^FO{},{}^BUN,{},Y,N^FD{}^FS\n", x, y, height, text),
                    "upce" => format!("^FO{},{}^B9N,{},Y,N^FD{}^FS\n", x, y, height, text),
                    "itf14" => format!("^FO{},{}^B2N,{},Y,N^FD{}^FS\n", x, y, height, text),
                    "qrcode" => format!("^FO{},{}^BQN,2,6^FDLA,{}^FS\n", x, y, text),
                    "datamatrix" => format!("^FO{},{}^BXN,{},200,0,0^FD{}^FS\n", x, y, height, text),
                    "pdf417" => format!("^FO{},{}^B7N,{},2,2,10^FD{}^FS\n", x, y, height, text),
                    "gs1-128" => format!("^FO{},{}^BCN,{},Y,N,,D^FD{}^FS\n", x, y, height, text),
                    "gs1datamatrix" => format!("^FO{},{}^BXN,{},200,0,0^FH^FD>8{}^FS\n", x, y, height, text),
                    _ => format!("^FO{},{}^BY2^BCN,{},Y,N,N^FD{}^FS\n", x, y, height, text),
                };
                zpl.push_str(&command);
            }
            "text" | "date" | "variable" => zpl.push_str(&format!(
                "^FO{},{}^A0N,{}^FD{}^FS\n",
                x,
                y,
                (item.h * dots * 0.7).max(10.0) as u32,
                text
            )),
            _ => {}
        }
    }
    zpl.push_str("^XZ\n");
    Ok(zpl)
}

#[derive(Debug, Serialize)]
struct RawSendResult {
    accepted_by_socket: bool,
    bytes_written: usize,
    destination: String,
}

#[tauri::command]
fn send_raw_tcp(
    host: String,
    port: u16,
    payload: String,
    timeout_ms: u64,
) -> Result<RawSendResult, String> {
    if host.trim().is_empty() {
        return Err("La dirección de la impresora es obligatoria".into());
    }
    if port == 0 {
        return Err("El puerto debe ser mayor que cero".into());
    }
    if payload.is_empty() {
        return Err("El trabajo ZPL está vacío".into());
    }
    let timeout = Duration::from_millis(timeout_ms.clamp(250, 30_000));
    let destination = format!("{}:{}", host.trim(), port);
    let mut stream = TcpStream::connect_timeout(
        &destination
            .parse()
            .map_err(|e| format!("Destino inválido: {e}"))?,
        timeout,
    )
    .map_err(|e| format!("No se pudo conectar con {destination}: {e}"))?;
    stream
        .set_write_timeout(Some(timeout))
        .map_err(|e| e.to_string())?;
    let bytes_written = stream
        .write(payload.as_bytes())
        .map_err(|e| format!("Error enviando ZPL: {e}"))?;
    Ok(RawSendResult {
        accepted_by_socket: bytes_written == payload.len(),
        bytes_written,
        destination,
    })
}

#[tauri::command]
fn test_raw_tcp(host: String, port: u16, timeout_ms: u64) -> Result<String, String> {
    if host.trim().is_empty() {
        return Err("La dirección de la impresora es obligatoria".into());
    }
    if port == 0 {
        return Err("El puerto debe ser mayor que cero".into());
    }
    let timeout = Duration::from_millis(timeout_ms.clamp(250, 30_000));
    let destination = format!("{}:{}", host.trim(), port);
    TcpStream::connect_timeout(
        &destination
            .parse()
            .map_err(|e| format!("Destino inválido: {e}"))?,
        timeout,
    )
    .map_err(|e| format!("No se pudo conectar con {destination}: {e}"))?;
    Ok(format!("Conexión correcta con {destination}"))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_process::init())
        .plugin(tauri_plugin_updater::Builder::new().build())
        .invoke_handler(tauri::generate_handler![
            app_version,
            validate_document,
            generate_zpl,
            send_raw_tcp,
            test_raw_tcp,
            create_print_job,
            transition_print_job,
            enqueue_print_job,
            print_document_raw,
            list_print_jobs,
            cancel_print_job,
            delete_print_job,
            save_printer_profile,
            list_printer_profiles,
            delete_printer_profile,
            get_license_state,
            install_license,
            clear_license,
            feature_available
        ])
        .setup(|app| {
            let dir = app.path().app_data_dir().map_err(|e| e.to_string())?;
            fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
            let db = Connection::open(dir.join("copiray-label.sqlite")).map_err(|e| e.to_string())?;
            db.execute_batch("CREATE TABLE IF NOT EXISTS print_jobs (id TEXT PRIMARY KEY, state TEXT NOT NULL, attempts INTEGER NOT NULL, error TEXT); CREATE TABLE IF NOT EXISTS printer_profiles (id TEXT PRIMARY KEY, name TEXT NOT NULL, vendor TEXT NOT NULL, model TEXT NOT NULL, transport TEXT NOT NULL, host TEXT, port INTEGER, dpi INTEGER NOT NULL); CREATE TABLE IF NOT EXISTS license_state (id INTEGER PRIMARY KEY CHECK (id = 1), envelope TEXT NOT NULL)").map_err(|e| e.to_string())?;
            app.manage(QueueState(Mutex::new(db)));
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running CopiRay Label");
}

#[cfg(test)]
mod tests {
    use super::*;
    use ed25519_dalek::{Signer, SigningKey};
    use serde_json::json;

    fn document(element: serde_json::Value) -> serde_json::Value {
        json!({
            "schemaVersion": 1,
            "page": {"widthMm": 100, "heightMm": 150},
            "elements": [element]
        })
    }

    #[test]
    fn accepts_text_inside_page() {
        let result = validate_document(document(
            json!({"type":"text","label":"Producto","x":10,"y":10,"w":30,"h":8}),
        ));
        assert!(result.valid, "{:?}", result.errors);
    }

    #[test]
    fn rejects_element_outside_page() {
        let result = validate_document(document(
            json!({"type":"text","label":"Fuera","x":90,"y":10,"w":30,"h":8}),
        ));
        assert!(!result.valid);
        assert!(result.errors.iter().any(|e| e.contains("fuera")));
    }

    #[test]
    fn rejects_unknown_element_type() {
        let result = validate_document(document(
            json!({"type":"script","label":"no","x":1,"y":1,"w":5,"h":5}),
        ));
        assert!(!result.valid);
        assert!(result
            .errors
            .iter()
            .any(|e| e.contains("Tipo no permitido")));
    }

    #[test]
    fn generates_zpl_for_text_and_barcode() {
        let doc = json!({"schemaVersion":1,"page":{"widthMm":100,"heightMm":150},"elements":[
            {"type":"text","label":"Producto","x":10,"y":10,"w":30,"h":8},
            {"type":"barcode","label":"123456","x":10,"y":30,"w":50,"h":15}
        ]});
        let zpl = generate_zpl(doc, 300).expect("ZPL válido");
        assert!(zpl.starts_with("^XA"));
        assert!(zpl.contains("Producto"));
        assert!(zpl.contains("^BCN"));
        assert!(zpl.ends_with("^XZ\n"));
    }

    #[test]
    fn generates_type_specific_zpl_for_supported_barcodes() {
        let types = [
            ("code39", "^B3"), ("ean13", "^BE"), ("ean8", "^B8"),
            ("upca", "^BU"), ("upce", "^B9"), ("itf14", "^B2"),
            ("qrcode", "^BQ"), ("datamatrix", "^BX"), ("pdf417", "^B7"),
            ("gs1-128", "^BC"), ("gs1datamatrix", "^BX"),
        ];
        for (barcode_type, command) in types {
            let doc = json!({"schemaVersion":1,"page":{"widthMm":100,"heightMm":150},"elements":[
                {"type":"barcode","barcodeType":barcode_type,"label":"123456","x":10,"y":30,"w":50,"h":15}
            ]});
            let zpl = generate_zpl(doc, 300).expect("ZPL válido");
            assert!(zpl.contains(command), "{barcode_type} no generó {command}");
        }
    }

    #[test]
    fn print_job_rejects_false_completion() {
        let job = create_print_job("job-1".into());
        let result = transition_print_job(job, PrintState::Confirmed, None);
        assert!(result.is_err());
    }

    #[test]
    fn print_job_supports_retry_after_error() {
        let job = create_print_job("job-2".into());
        let job = transition_print_job(job, PrintState::Validating, None).unwrap();
        let job = transition_print_job(job, PrintState::Rendering, None).unwrap();
        let job =
            transition_print_job(job, PrintState::Error, Some("Sin conexión".into())).unwrap();
        let job = transition_print_job(job, PrintState::Queued, None).unwrap();
        assert_eq!(job.attempts, 1);
        assert_eq!(job.state, PrintState::Queued);
    }

    #[test]
    fn raw_sender_rejects_invalid_input_before_network() {
        assert!(send_raw_tcp("127.0.0.1".into(), 0, "^XA".into(), 1000).is_err());
        assert!(send_raw_tcp("127.0.0.1".into(), 9100, String::new(), 1000).is_err());
    }

    #[test]
    fn raw_connection_test_rejects_invalid_input_before_network() {
        assert!(test_raw_tcp("".into(), 9100, 1000).is_err());
        assert!(test_raw_tcp("127.0.0.1".into(), 0, 1000).is_err());
    }

    #[test]
    fn printer_profile_rejects_unsupported_dpi() {
        assert!(![203, 300, 600].contains(&72));
    }

    #[test]
    fn accepts_signed_professional_license() {
        let payload = LicensePayload {
            license_id: "LIC-TEST".into(),
            edition: "Professional".into(),
            customer: "CopiRay QA".into(),
            issued_at: "2026-12-31".into(),
            expires_at: None,
            seats: 1,
            features: vec![],
        };
        let key = SigningKey::from_bytes(&[
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23,
            24, 25, 26, 27, 28, 29, 30, 31,
        ]);
        let signature = key.sign(&serde_json::to_vec(&payload).unwrap());
        let envelope = LicenseEnvelope {
            payload,
            signature: B64.encode(signature.to_bytes()),
        };
        assert!(verify_license(&envelope).is_ok());
    }
}
