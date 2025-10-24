const STORAGE_KEY = 'products_sort_option_v1';

const products = [
  { id: 1, name: 'Plov', price: 180, desc: "Tashkent's plov" },
  { id: 2, name: 'Samsa', price: 90, desc: 'Tandyr samsa' },
  { id: 3, name: 'Lagman', price: 140, desc: 'Handmade lagman' },
  { id: 4, name: 'Manti', price: 120, desc: 'Steamed manti' },
  { id: 5, name: 'Shashlik', price: 260, desc: 'Grilled shashlik' }
];

const originalOrder = products.map(p => p.id);

const select = document.getElementById('sort');
const goodsEl = document.getElementById('goods');

function render(list) {
  goodsEl.innerHTML = '';
  list.forEach(p => {
    goodsEl.innerHTML += `
      <div class="card">
        <div class="name">${p.name}</div>
        <div class="price">${p.price} сом</div>
        <div class="desc">${p.desc}</div>
      </div>
    `;
  });
}

function applySort(type) {
  let sorted = [...products];

  if (type === 'price-asc') sorted.sort((a, b) => a.price - b.price);
  else if (type === 'price-desc') sorted.sort((a, b) => b.price - a.price);
  else if (type === 'name-asc') sorted.sort((a, b) => a.name.localeCompare(b.name));
  else sorted.sort((a, b) => originalOrder.indexOf(a.id) - originalOrder.indexOf(b.id));

  render(sorted);
}

select.addEventListener('change', (e) => {
  localStorage.setItem(STORAGE_KEY, e.target.value);
  applySort(e.target.value);
});

(function init() {
  const saved = localStorage.getItem(STORAGE_KEY);
  select.value = saved ? saved : 'default';
  applySort(select.value);
})();
