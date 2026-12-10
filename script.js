const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
if (menu && nav) menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
const form = document.querySelector('#idea-form');
if (form) form.addEventListener('submit', (event) => { event.preventDefault(); const status = document.querySelector('#form-status'); status.textContent = 'Thanks! Your idea is ready to be added to the adventure list.'; form.reset(); });
