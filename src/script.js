const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

ScrollReveal().reveal('.image', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

ScrollReveal().reveal('.cta', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('.services', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('.testimonials', {
        origin: 'left',
        duration: 1000,
        distance: '20%'
    })
