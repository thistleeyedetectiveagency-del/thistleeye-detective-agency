const menu = document.querySelector('#menu-toggle');
const links = document.querySelector('#nav-links');
menu?.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
links?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => links.classList.remove('open')));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

document.querySelectorAll('.service-contact').forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  });
});
document.querySelectorAll('.service-card').forEach((card) => {
  card.addEventListener('click', (event) => {
    if (!event.target.closest('a')) document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  });
});
document.querySelector('#brief-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = document.querySelector('#form-status');
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = String(data.get('name') ?? '').trim();
  const contact = String(data.get('contact') ?? '').trim();
  const brief = String(data.get('brief') ?? '').trim();
  const subject = `Confidential brief from ${name}`;
  const body = `Name: ${name}\nBest way to reach: ${contact}\n\nBrief:\n${brief}`;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'generate_lead',
    lead_method: 'confidential_brief_form',
  });
  status.textContent = 'Opening your email app…';
  window.location.href = `mailto:thistleeyedetectiveagency@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
