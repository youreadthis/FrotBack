const formatPrice = (price) => `${new Intl.NumberFormat('ru-RU').format(price)} ₽`;

const calculateDiscount = (price, oldPrice) => {
  if (oldPrice <= price || oldPrice <= 0) {
    return { amount: 0, percent: 0 };
  }

  const amount = oldPrice - price;
  const percent = Math.round((amount / oldPrice) * 100);
  return { amount, percent };
};

const getProductStatus = (item) => {
  if (item.inStock && item.price > 0) {
    return 'В наличии';
  }

  if (!item.inStock || item.price <= 0) {
    return 'Нет в наличии';
  }

  return 'Статус уточняется';
};

const getShortDescription = (item) => {
  const discount = calculateDiscount(item.price, item.oldPrice);
  const priceText = formatPrice(item.price);
  const discountText = discount.percent > 0 ? `, скидка ${discount.percent}%` : '';

  return `${item.name} — ${item.category.name}, ${priceText}${discountText}. ${getProductStatus(item)}.`;
};

const product = window.product;
const quantity = 2;
const discount = calculateDiscount(product.price, product.oldPrice);

console.log('Объект товара:', product);
console.log('Цена:', formatPrice(product.price));
console.log('Стоимость двух товаров:', formatPrice(product.price * quantity));
console.log('Скидка:', `${formatPrice(discount.amount)} (${discount.percent}%)`);
console.log('Цена ниже прежней:', product.price < product.oldPrice);
console.log('В наличии и цена больше нуля:', product.inStock && product.price > 0);
console.log('Нет в наличии или цена некорректна:', !product.inStock || product.price <= 0);
console.log('Статус товара:', getProductStatus(product));
console.log('Краткое описание:', getShortDescription(product));

const lessonMessage = document.querySelector('#lesson-message');
lessonMessage.textContent = 'Учебный скрипт выполнен. Подробности и результаты функций смотрите в консоли браузера.';