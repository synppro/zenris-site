const field = document.querySelector('.journal .search');
const searchBox = field.querySelector('input');
const results = document.querySelector('#results');
const latest = document.querySelector('#latest');
const normalize = value => value.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
if (window.blogIndex) field.hidden = false;
searchBox.addEventListener('input', () => {
  const query = normalize(searchBox.value.trim());
  latest.hidden = !!query;
  results.hidden = !query;
  if (!query) return;
  const terms = query.split(/\s+/);
  const hits = window.blogIndex.filter(([title,,,desc]) => {
    const text = normalize(title+' '+desc);
    return terms.every(term => text.includes(term));
  });
  const heading = document.createElement('h2');
  heading.textContent = hits.length ? 'Articole găsite ('+hits.length+')' : 'Încearcă alt termen de căutare.';
  results.replaceChildren(heading,...hits.map(([title,,path]) => {
    const a = document.createElement('a');
    a.href = '/'+path;
    a.textContent = title;
    return a;
  }));
});
