// === SCROLL REVEAL EFFECT ===
const fadeElements = document.querySelectorAll(".fade-in");

function handleScroll() {
  fadeElements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", handleScroll);
handleScroll(); // Trigger on load

// === SMOOTH SCROLL NAVIGATION ===
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// === DARK MODE TOGGLE ===
const toggleBtn = document.createElement('button');
toggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
toggleBtn.classList.add('dark-toggle');
document.body.appendChild(toggleBtn);

toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const icon = toggleBtn.querySelector('i');
  icon.classList.toggle('fa-sun');
  icon.classList.toggle('fa-moon');
});

// === HEADER SCROLL EFFECT ===
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 50 ? '0 4px 15px rgba(0,0,0,0.5)' : 'none';
});

// === TYPING EFFECT (for Career Objective) ===
const heroText = document.querySelector('#hero p');
const text = heroText.textContent;
heroText.textContent = '';
let i = 0;

function typingEffect() {
  if (i < text.length) {
    heroText.textContent += text.charAt(i);
    i++;
    setTimeout(typingEffect, 50);
  }
}
typingEffect();