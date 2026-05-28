

ScrollReveal({

  distance: '60px',
  duration: 1500,
  delay: 200,
  reset: false

});

ScrollReveal().reveal('.hero-text', {
  origin: 'top'
});

ScrollReveal().reveal('.about-card', {
  origin: 'left',
  interval: 100
});

ScrollReveal().reveal('.skill-box', {
  origin: 'bottom',
  interval: 100
});

ScrollReveal().reveal('.project-card', {
  origin: 'bottom',
  interval: 100
});

ScrollReveal().reveal('.contact-card', {
  origin: 'right',
  interval: 100
});