const menu = document.querySelector('#menu');
const dialog = document.querySelector('dialog');
const content = document.querySelector('#content');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Cerrar ×' : 'Menú ☰';
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
document.querySelector('nav').onclick = () => toggleMenu(false);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') toggleMenu(false);
});
function show(title, text) {
  toggleMenu(false);
  dialog.classList.remove('large');
  content.replaceChildren();
  for (const [tag, value] of [['h2',title],['p',text]]) {
    const node = document.createElement(tag);
    node.textContent = value;
    content.append(node);
  }
  dialog.showModal();
}
function link(label, href, primary=false) {
  const a = document.createElement('a');
  a.href = href;
  a.textContent = label;
  if (primary) a.className = 'cta';
  content.append(a);
}
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
document.querySelector('#zoom').onclick = () => {
  dialog.classList.add('large');
  content.replaceChildren(document.querySelector('#zoom img').cloneNode());
  dialog.showModal();
};
document.querySelectorAll('[data-os]').forEach(button => {
  button.onclick = () => {
    const os = button.dataset.os;
    show('Descargar para ' + os, 'CopiRay Label 0.1.0 · GitHub Releases');
    for (const [label, file] of Object.entries(installers[os])) link(label + ' ↓', baseURL + file, true);
  };
});
document.querySelectorAll('[data-contact]').forEach(button => {
  button.onclick = () => {
    const subject = 'CopiRay Label · ' + button.dataset.contact;
    show(subject, 'Escríbenos a ' + contactEmail + ' para consultar opciones de licencia o resolver dudas sobre tu instalación.');
    link('Abrir correo', 'mailto:' + contactEmail + '?subject=' + encodeURIComponent(subject), true);
  };
});
document.querySelector('[data-info="legal"]').onclick = () => {
  show('Aviso legal', 'Esta página presenta CopiRay Label. Las etiquetas ilustradas contienen datos de ejemplo. Las descargas se alojan en GitHub. Para consultas sobre el uso del software, contacta con CopiRay.');
  link(contactEmail, 'mailto:' + contactEmail);
};
document.querySelector('[data-info="privacidad"]').onclick = () => {
  show('Privacidad', 'Esta página no instala cookies propias ni integra herramientas de analítica. Las descargas se realizan en GitHub, que aplica su propia política de privacidad. El botón de correo abre tu aplicación de email y tú decides qué datos enviar a CopiRay.');
  link(contactEmail, 'mailto:' + contactEmail);
};
