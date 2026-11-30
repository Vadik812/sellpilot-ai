const form = document.getElementById('adForm');
const $ = (id) => document.getElementById(id);
let latestText = '';

function clean(value) {
  return value.trim().replace(/\s+/g, ' ');
}
function makeListing(data) {
  const title = data.product.length > 65 ? data.product.slice(0, 62) + '…' : data.product;
  const priceLine = data.price ? `Цена: ${data.price} ₽.` : '';
  const details = data.details ? `\n\nОсобенности: ${data.details}` : '';
  let conditionText = data.condition;
  if (conditionText === 'Есть недостатки') {
    conditionText += '. Недостатки лучше подробно указать в объявлении и показать на фотографиях.';
  }
  const description = [
    `${data.product} — ${conditionText.toLowerCase()}.`,
    priceLine,
    data.details ? `\n${data.details}` : '',
    '\n\nПеред покупкой можно осмотреть товар и задать дополнительные вопросы. Пожалуйста, уточняйте наличие и условия передачи заранее.'
  ].filter(Boolean).join(' ').replace(/\s+\n/g, '\n').trim();
  const features = [
    `Категория: ${data.category}`,
    `Состояние: ${data.condition}`,
    ...(data.price ? [`Цена: ${data.price} ₽`] : []),
    ...(data.details ? [`Дополнительно: ${data.details}`] : [])
  ];
  return { title, description, features };
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = {
    category: $('category').value,
    product: clean($('product').value),
    condition: $('condition').value,
    price: clean($('price').value).replace(/[^\d]/g, ''),
    details: clean($('details').value)
  };
  if (!data.product) return;
  if (data.price && Number(data.price) <= 0) {
    alert('Укажите корректную цену или оставьте поле пустым.');
    return;
  }
  const result = makeListing(data);
  $('outTitle').textContent = result.title;
  $('outDescription').textContent = result.description;
  $('outFeatures').replaceChildren(...result.features.map(item => {
    const li = document.createElement('li');
    li.textContent = item;
    return li;
  }));
  latestText = `${result.title}\n\n${result.description}\n\nХарактеристики:\n${result.features.map(x => '• ' + x).join('\n')}`;
  $('emptyState').classList.add('hidden');
  $('output').classList.remove('hidden');
  $('status').textContent = 'Результат готов';
  $('copyNote').textContent = '';
  $('resultPanel').scrollIntoView({behavior:'smooth', block:'start'});
});

$('copyBtn').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(latestText);
    $('copyNote').textContent = 'Объявление скопировано.';
  } catch {
    const area = document.createElement('textarea');
    area.value = latestText;
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
    $('copyNote').textContent = 'Попробуйте вставить текст в нужное поле.';
  }
});
