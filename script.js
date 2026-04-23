// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// FAQ accordion
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-a');
    const isOpen = btn.getAttribute('aria-expanded') === 'true';

    // Close all others
    document.querySelectorAll('.faq-item').forEach(other => {
      other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      other.querySelector('.faq-a').classList.remove('open');
    });

    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      answer.classList.add('open');
    }
  });
});

// Booking form
const form = document.getElementById('booking-form');
const successMsg = document.getElementById('form-success');

form.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;

  ['first-name', 'last-name', 'email'].forEach(id => {
    const field = document.getElementById(id);
    const empty = field.value.trim() === '';
    const badEmail = id === 'email' && !field.value.includes('@');
    field.classList.toggle('error', empty || badEmail);
    if (empty || badEmail) valid = false;
  });

  if (!valid) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';

  setTimeout(() => {
    successMsg.hidden = false;
    form.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = 'Request Appointment';
    successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 900);
});

// Clear error state on input
form.querySelectorAll('input, select').forEach(el => {
  el.addEventListener('input', () => el.classList.remove('error'));
});

// Scroll reveal animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.about-card, .service-card, .step, .testimonial-card, .faq-item, .hero-stats, .book-text, .book-form'
).forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});
