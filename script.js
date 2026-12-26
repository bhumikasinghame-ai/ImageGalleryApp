// Small enhancements for the Image Gallery App
document.getElementById('year').textContent = new Date().getFullYear();

const galleryCards = document.querySelectorAll('.gallery-card');
document.getElementById('photoCount').textContent =
  `${String(galleryCards.length).padStart(2, '0')} PHOTOS`;

// Make the hover caption accessible on keyboard as well.
galleryCards.forEach((card) => {
  card.setAttribute('tabindex', '0');
  card.addEventListener('focus', () => card.classList.add('is-focused'));
  card.addEventListener('blur', () => card.classList.remove('is-focused'));
});
