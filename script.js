const searchInput = document.getElementById('searchInput');
const cards = document.querySelectorAll('.news-card');

searchInput.addEventListener('input', (e) => {
  const term = e.target.value.toLowerCase();
  cards.forEach(card => {
    const text = card.innerText.toLowerCase();
    card.style.display = text.includes(term) ? 'flex' : 'none';
  });
});
