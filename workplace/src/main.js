// Menu toggle for mobile
const navToggle = document.getElementById('nav-toggle');
const navList = document.getElementById('nav-list');
if(navToggle){
  navToggle.addEventListener('click', ()=>{
    navList.classList.toggle('active');
  });
}

// Close menu when a link is clicked
document.querySelectorAll('.nav-list a').forEach(a=>{
  a.addEventListener('click', ()=>{
    navList.classList.remove('active');
  });
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
    }
  })
});

// Theme (dark mode) toggle
const themeToggle = document.getElementById('theme-toggle');
function applyTheme(theme){
  if(theme === 'dark'){
    document.body.classList.add('dark');
    if(themeToggle) themeToggle.textContent = '☀️';
    localStorage.setItem('theme','dark');
  } else {
    document.body.classList.remove('dark');
    if(themeToggle) themeToggle.textContent = '🌙';
    localStorage.setItem('theme','light');
  }
}

// Initialize theme from localStorage or system preference
(function(){
  const saved = localStorage.getItem('theme');
  if(saved){
    applyTheme(saved);
  } else if(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches){
    applyTheme('dark');
  } else {
    applyTheme('light');
  }
})();

if(themeToggle){
  themeToggle.addEventListener('click', ()=>{
    const isDark = document.body.classList.contains('dark');
    applyTheme(isDark ? 'light' : 'dark');
  });
}

// Reveal on scroll (smooth entrance animations)
(function(){
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const selector = '.timeline-item, .skill-list li, .education-list li, .section h3, .hero-text, .hero-photo img';
  const nodes = Array.from(document.querySelectorAll(selector));
  if(nodes.length === 0) return;

  // Apply base reveal class and small stagger
  nodes.forEach((el, i)=>{
    el.classList.add('reveal');
    // stagger delay but keep small values
    el.style.transitionDelay = `${Math.min(i * 60, 480)}ms`;
  });

  if(prefersReduced){
    // If user prefers reduced motion, reveal immediately without animation
    nodes.forEach(el => el.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12, rootMargin: '0px 0px -8% 0px'});

  nodes.forEach(el => observer.observe(el));
})();

// Simple contact form handler (opens mail client)
const form = document.getElementById('contact-form');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const subject = encodeURIComponent('Contact depuis le CV — ' + (name || '')); 
    const body = encodeURIComponent(`Nom: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:anas.bouryaln@gmail.com?subject=${subject}&body=${body}`;
  });
}
