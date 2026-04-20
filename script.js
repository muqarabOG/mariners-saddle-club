/* ==========================================
   MARINER'S SADDLE CLUB – JavaScript
   ========================================== */

// ===== PRELOADER =====
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 2000);
});
document.body.style.overflow = 'hidden'; // prevent scroll during preload


const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    backToTop.classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    backToTop.classList.remove('visible');
  }

  // Active nav link
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 100;
  sections.forEach(s => {
    const top = s.offsetTop;
    const h = s.offsetHeight;
    const id = s.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollPos >= top && scrollPos < top + h) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
});

// ===== BACK TO TOP =====
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Close menu on nav link click
document.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

// ===== CONTACT FORM — WhatsApp Redirect =====
function handleSubmit(e) {
  e.preventDefault();

  const fname    = document.getElementById('fname').value.trim();
  const lname    = document.getElementById('lname').value.trim();
  const femail   = document.getElementById('femail').value.trim();
  const fphone   = document.getElementById('fphone').value.trim();
  const fprogram = document.getElementById('fprogram').value;
  const fmessage = document.getElementById('fmessage').value.trim();

  const btn     = document.getElementById('form-submit');
  const success = document.getElementById('formSuccess');

  btn.textContent = 'Opening WhatsApp...';
  btn.disabled = true;

  // Build a nicely formatted WhatsApp message
  let msg = `*New Booking Inquiry – Mariner's Saddle Club*\n\n`;
  msg += `👤 *Name:* ${fname} ${lname}\n`;
  msg += `✉️ *Email:* ${femail}\n`;
  if (fphone) msg += `📞 *Phone:* ${fphone}\n`;
  if (fprogram) msg += `🐴 *Program Interest:* ${fprogram}\n`;
  if (fmessage) msg += `\n💬 *Message:*\n${fmessage}`;

  const encoded = encodeURIComponent(msg);
  const waURL   = `https://wa.me/923377131020?text=${encoded}`;

  setTimeout(() => {
    // Open WhatsApp
    window.open(waURL, '_blank');

    // Show success state
    btn.textContent = '✓ WhatsApp Opened!';
    btn.style.background = 'linear-gradient(135deg, #25d366, #128c7e)';
    success.classList.add('show');

    // Reset after 4s
    setTimeout(() => {
      document.getElementById('contactForm').reset();
      btn.textContent = 'Send Message →';
      btn.style.background = '';
      btn.disabled = false;
      success.classList.remove('show');
    }, 4000);
  }, 800);
}

// ===== SCROLL REVEAL ANIMATION =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply to cards and sections
const revealElements = document.querySelectorAll(
  '.program-card, .review-card, .why-card, .feature-item, .sport-card, .sport-mini-card, .contact-card, .gallery-item, .timing-item'
);
revealElements.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = `opacity 0.6s ease ${(i % 6) * 0.08}s, transform 0.6s ease ${(i % 6) * 0.08}s`;
  revealObserver.observe(el);
});

// ===== SMOOTH SCROLL for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== TICKER Pause on hover =====
const ticker = document.querySelector('.ticker');
if (ticker) {
  ticker.addEventListener('mouseenter', () => ticker.style.animationPlayState = 'paused');
  ticker.addEventListener('mouseleave', () => ticker.style.animationPlayState = 'running');
}

// ===== HERO PARALLAX (subtle) =====
const heroImg = document.querySelector('.hero-img');
if (heroImg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroImg.style.transform = `scale(1.08) translateY(${scrolled * 0.15}px)`;
    }
  });
}

// ===== GALLERY lightbox =====
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const caption = item.querySelector('.gallery-hover span')?.textContent || '';
    openLightbox(img.src, caption);
  });
});

function openLightbox(src, caption) {
  const lb = document.createElement('div');
  lb.id = 'lightbox';
  lb.style.cssText = `
    position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.95);
    display:flex;flex-direction:column;align-items:center;justify-content:center;
    cursor:pointer;animation:fadeIn 0.3s ease;
  `;
  lb.innerHTML = `
    <style>@keyframes fadeIn{from{opacity:0}to{opacity:1}}</style>
    <button style="position:absolute;top:24px;right:32px;background:none;border:none;color:white;font-size:2rem;cursor:pointer;line-height:1;">✕</button>
    <img src="${src}" style="max-width:90vw;max-height:80vh;object-fit:contain;border-radius:16px;box-shadow:0 20px 80px rgba(0,0,0,0.8);" alt="${caption}" />
    <p style="margin-top:16px;color:rgba(255,255,255,0.7);font-size:0.95rem;font-family:'Outfit',sans-serif;">${caption}</p>
  `;
  document.body.appendChild(lb);
  lb.addEventListener('click', () => lb.remove());
  document.addEventListener('keydown', function esc(e) {
    if (e.key === 'Escape') { lb.remove(); document.removeEventListener('keydown', esc); }
  });
}

// ===== STATS COUNTER ANIMATION =====
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1500;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = target % 1 !== 0 ? (eased * target).toFixed(1) : Math.floor(eased * target);
    el.textContent = val + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statNums = document.querySelectorAll('.stat-num');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const text = el.textContent;
      if (text.includes('4.4')) animateCounter(el, 4.4, '★');
      else if (text.includes('442')) animateCounter(el, 442, '+');
      else if (text.includes('6')) animateCounter(el, 6, '+');
      statsObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
statNums.forEach(el => statsObserver.observe(el));

console.log("🐴 Mariner's Saddle Club – Website loaded. Ride on!");

// ===== FAQ TOGGLE =====
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isActive = item.classList.contains('active');
  // Close all
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
  // Open clicked if it was closed
  if (!isActive) item.classList.add('active');
}
// Open first FAQ by default
const firstFaq = document.querySelector('.faq-item');
if (firstFaq) firstFaq.classList.add('active');


const waFloat = document.getElementById('whatsappFloat');
if (waFloat) {
  waFloat.style.opacity = '0';
  waFloat.style.transform = 'translateY(20px) scale(0.8)';
  waFloat.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  setTimeout(() => {
    waFloat.style.opacity = '1';
    waFloat.style.transform = 'translateY(0) scale(1)';
  }, 2500);
}

