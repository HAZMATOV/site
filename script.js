function toggleMenu() {
  document.getElementById('mobileNav').classList.toggle('open');
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      if (document.getElementById('mobileNav').classList.contains('open')) {
        toggleMenu();
      }
    }
  });
});
