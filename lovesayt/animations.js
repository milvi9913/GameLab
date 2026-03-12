// animations.js
document.addEventListener('DOMContentLoaded', function() {
  const cards = document.querySelectorAll('.game-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Можно прекратить наблюдение после появления
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2, // элемент считается видимым, когда 20% его площади в зоне видимости
    rootMargin: '0px'
  });

  cards.forEach(card => {
    observer.observe(card);
  });
});