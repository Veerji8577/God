// Category Tabs Filtering
const tabButtons = document.querySelectorAll('.tab-btn');
const galleryCards = document.querySelectorAll('.gallery-card');

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filterValue = btn.getAttribute('data-filter');

    galleryCards.forEach((card) => {
      const cardType = card.getAttribute('data-type');
      if (filterValue === 'all' || cardType === filterValue.slice(0, -1)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Live Search Input Filter
const searchInput = document.getElementById('searchInput');

searchInput.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase().trim();

  galleryCards.forEach((card) => {
    const title = card.getAttribute('data-title').toLowerCase();
    card.style.display = title.includes(query) ? 'block' : 'none';
  });
});

// Bottom Navigation Active State
const navButtons = document.querySelectorAll('.nav-btn');

navButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    navButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
  });
});
