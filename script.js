document.getElementById('year').textContent = new Date().getFullYear();

const accents = ['Refined', 'Focused', 'Polished'];
const heroBadge = document.querySelector('.hero-card .card-label');
if (heroBadge) {
  heroBadge.textContent = `Featured launch · ${accents[new Date().getDate() % accents.length]}`;
}
