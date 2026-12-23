document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.hero__nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
});