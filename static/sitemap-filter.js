const filter = document.getElementById('sitemap-filter');
const rows = [...document.querySelectorAll('#sitemap-list .sitemap-item')];
const empty = document.getElementById('sitemap-empty');

filter.closest('.sitemap-toolbar').hidden = false;
filter.addEventListener('input', () => {
  const query = filter.value.trim().toLowerCase();
  for (const row of rows) {
    row.hidden = !row.dataset.search.toLowerCase().includes(query);
  }
  empty.classList.toggle('is-visible', !rows.some((row) => !row.hidden));
});
