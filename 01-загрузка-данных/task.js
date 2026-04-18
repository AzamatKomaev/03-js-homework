const API_URL = 'https://students.netoservices.ru/nestjs-backend/slow-get-courses';
const CACHE_KEY = 'currencyCoursesCache';

const loader = document.getElementById('loader');
const itemsContainer = document.getElementById('items');

function renderCourses(valute) {
  itemsContainer.innerHTML = '';
  Object.values(valute).forEach((currency) => {
    const item = document.createElement('div');
    item.className = 'item';
    item.innerHTML = `
      <div class="item__code">${currency.CharCode}</div>
      <div class="item__value">${currency.Value}</div>
      <div class="item__currency">руб.</div>
    `;
    itemsContainer.appendChild(item);
  });
}

function hideLoader() {
  loader.classList.remove('loader_active');
}

const cached = localStorage.getItem(CACHE_KEY);
if (cached) {
  try {
    renderCourses(JSON.parse(cached));
    hideLoader();
  } catch (e) {
    localStorage.removeItem(CACHE_KEY);
  }
}

fetch(API_URL)
  .then((response) => response.json())
  .then((data) => {
    const valute = data.response.Valute;
    renderCourses(valute);
    localStorage.setItem(CACHE_KEY, JSON.stringify(valute));
    hideLoader();
  })
  .catch((error) => {
    console.error('Ошибка загрузки курса валют:', error);
    hideLoader();
  });
