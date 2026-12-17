const EMAIL = 'momotaj610001@gmail.com';
const WHATSAPP = '8801892639675';

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// Mobile menu
const menu = $('.menu'), nav = $('#menu');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Highlight the current section in the navbar
const spy = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
    $$('#menu a:not(.btn)').forEach((a) =>
      a.classList.toggle('active', a.hash === '#' + target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main section').forEach((s) => spy.observe(s));

// Reveal cards and fill skill bars on scroll
document.documentElement.classList.add('js');
const seen = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
    target.classList.add(target.classList.contains('skills') ? 'shown' : 'visible');
    seen.unobserve(target);
  });
}, { threshold: 0.1 });
$$('.reveal, .skills').forEach((el) => seen.observe(el));

// Back-to-top button
addEventListener('scroll', () => $('#top').classList.toggle('show', scrollY > 600), { passive: true });

// Portfolio filters
$$('.filters button').forEach((button) => button.addEventListener('click', () => {
  $$('.filters button').forEach((b) => b.classList.toggle('on', b === button));
  $$('.project').forEach((p) => {
    p.hidden = button.dataset.f !== 'all' && p.dataset.cat !== button.dataset.f;
  });
}));

// Project details popup
$$('.view').forEach((button) => button.addEventListener('click', () => {
  const card = button.closest('.project');
  const img = card.querySelector('img');
  $('#m-img').src = img.src;
  $('#m-img').alt = img.alt;
  $('#m-title').textContent = card.querySelector('h3').textContent;
  $('#m-text').textContent = card.querySelector('p').textContent;
  $('#modal').showModal();
}));

// Contact form: validates, then opens the visitor's email app or WhatsApp
$('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const status = $('#status');
  const fields = [...form.querySelectorAll('input, textarea')];
  fields.forEach((f) => {
    f.value = f.value.trim();
    f.setAttribute('aria-invalid', !f.checkValidity());
  });
  const bad = fields.find((f) => !f.checkValidity());
  if (bad) {
    status.textContent = bad.type === 'email' ? 'Enter a valid email address.' : 'Fill in all fields.';
    bad.focus();
    return;
  }
  const d = new FormData(form);
  const body = `${d.get('message')}\n\nFrom: ${d.get('name')} (${d.get('email')})`;
  if (e.submitter?.value === 'wa') {
    open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(d.get('subject') + '\n\n' + body)}`, '_blank', 'noopener');
  } else {
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(d.get('subject'))}&body=${encodeURIComponent(body)}`;
  }
  status.textContent = 'Your message is not sent yet. Press send in the app that opens.';
});

$('#year').textContent = new Date().getFullYear();
