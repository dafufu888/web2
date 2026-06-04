const header = document.getElementById('header');
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const navLinks = Array.from(document.querySelectorAll('.nav a'));
const sections = navLinks
  .map((link) => link.getAttribute('href'))
  .filter((href) => href && href.startsWith('#'))
  .map((href) => document.querySelector(href))
  .filter(Boolean);

const updateHeader = () => {
  header.classList.toggle('scrolled', window.scrollY > 12);
};

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const formatNumber = (value) => {
  if (value === 99.5) return '99.5%';
  return `${Math.round(value).toLocaleString()}+`;
};

const animateNumber = (el) => {
  const target = Number(el.dataset.target);
  const duration = 1200;
  const startTime = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = formatNumber(target * eased);

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = formatNumber(target);
    }
  };

  requestAnimationFrame(tick);
};

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('[data-target]').forEach(animateNumber);
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);

const stats = document.querySelector('.stats-section');
if (stats) statsObserver.observe(stats);

const activeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.remove('active'));
        const current = navLinks.find((link) => link.getAttribute('href') === `#${entry.target.id}`);
        if (current) current.classList.add('active');
      }
    });
  },
  { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
);

sections.forEach((section) => activeObserver.observe(section));

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const cards = document.querySelectorAll('.card, .solution-card, .case-card, .detail-card, .ai-card');
cards.forEach((card) => {
  card.addEventListener('mouseenter', function () {
    this.style.transform = 'translateY(-8px) scale(1.01)';
  });
  card.addEventListener('mouseleave', function () {
    this.style.transform = 'translateY(0) scale(1)';
  });
});

const icons = document.querySelectorAll('.icon');
icons.forEach((icon) => {
  icon.addEventListener('mouseenter', function () {
    this.style.transform = 'translateY(-5px) scale(1.08)';
  });
  icon.addEventListener('mouseleave', function () {
    this.style.transform = 'translateY(0) scale(1)';
  });
});

const buttons = document.querySelectorAll('.btn');
buttons.forEach((btn) => {
  btn.addEventListener('mouseenter', function (e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ripple = document.createElement('span');
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.4)';
    ripple.style.width = ripple.style.height = '20px';
    ripple.style.left = `${x - 10}px`;
    ripple.style.top = `${y - 10}px`;
    ripple.style.transform = 'scale(0)';
    ripple.style.transition = 'transform 0.6s ease-out';
    ripple.style.pointerEvents = 'none';
    this.appendChild(ripple);
    setTimeout(() => {
      ripple.style.transform = 'scale(4)';
      ripple.style.opacity = '0';
    }, 10);
    setTimeout(() => ripple.remove(), 600);
  });
});

document.querySelectorAll('a').forEach((link) => {
  link.addEventListener('mouseenter', function () {
    this.style.transition = 'all 0.3s ease';
  });
});

const brandMark = document.querySelector('.brand-mark');
if (brandMark) {
  brandMark.addEventListener('mouseenter', function () {
    this.style.animation = 'none';
    setTimeout(() => {
      this.style.animation = '';
    }, 10);
  });
}

const createLightbox = () => {
  const overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  
  const content = document.createElement('div');
  content.className = 'lightbox-content';
  
  const img = document.createElement('img');
  img.className = 'lightbox-image';
  
  const close = document.createElement('button');
  close.className = 'lightbox-close';
  close.innerHTML = '&times;';
  
  content.appendChild(img);
  content.appendChild(close);
  overlay.appendChild(content);
  document.body.appendChild(overlay);
  
  const openLightbox = (src, alt) => {
    img.src = src;
    img.alt = alt;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };
  
  const closeLightbox = () => {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  };
  
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || e.target === close) {
      closeLightbox();
    }
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      closeLightbox();
    }
  });
  
  document.querySelectorAll('.zoomable-img').forEach((img) => {
    img.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(img.src, img.alt);
    });
  });
};

document.addEventListener('DOMContentLoaded', createLightbox);