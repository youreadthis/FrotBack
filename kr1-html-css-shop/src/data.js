export const servers = [
  {
    id: 'emberfall',
    name: 'Emberfall',
    game: 'Minecraft',
    mode: 'Выживание · 1.21',
    players: '1 284',
    accent: '#ff6600',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1500&q=85',
    description: 'Большой мир, дружное сообщество и честное выживание без вайпов.',
    items: [
      { id: 'vip', name: 'VIP на 30 дней', category: 'Привилегии', price: 349, description: 'Цветной префикс, /craft и дополнительные точки дома.' },
      { id: 'elite', name: 'ELITE навсегда', category: 'Привилегии', price: 990, description: 'Максимальный комфорт и особый статус в чате.' },
      { id: 'coins', name: '1 000 искр', category: 'Валюта', price: 199, description: 'Внутриигровая валюта для покупок на сервере.' },
      { id: 'key', name: 'Легендарный ключ', category: 'Предметы', price: 129, description: 'Открой сундук и забери редкую добычу.' },
    ],
  },
  {
    id: 'neon-district',
    name: 'Neon District',
    game: 'GTA V',
    mode: 'Roleplay · 18+',
    players: '936',
    accent: '#009999',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1500&q=85',
    description: 'Город, в котором каждая история начинается с чистого листа.',
    items: [
      { id: 'capital', name: 'Стартовый капитал', category: 'Валюта', price: 299, description: 'Пополнение игрового счёта для начала своего дела.' },
      { id: 'car', name: 'Автомобильный набор', category: 'Предметы', price: 599, description: 'Набор для тех, кто любит быструю езду.' },
      { id: 'premium', name: 'Premium на месяц', category: 'Привилегии', price: 449, description: 'Бонусы, очередь входа и эксклюзивный стиль.' },
    ],
  },
  {
    id: 'frostline',
    name: 'Frostline',
    game: 'Minecraft',
    mode: 'SkyBlock · 1.20',
    players: '517',
    accent: '#009999',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1500&q=85',
    description: 'Построй остров мечты и преврати его в империю над облаками.',
    items: [
      { id: 'polar', name: 'Полярный ранг', category: 'Привилегии', price: 279, description: 'Особые команды и доступ к закрытым зонам.' },
      { id: 'crystals', name: '500 кристаллов', category: 'Валюта', price: 149, description: 'Кристаллы для развития твоего острова.' },
      { id: 'pet', name: 'Ледяной спутник', category: 'Предметы', price: 219, description: 'Редкий спутник для приключений.' },
    ],
  },
  {
    id: 'wildlands',
    name: 'Wildlands',
    game: 'Rust',
    mode: 'Vanilla · x2',
    players: '2 041',
    accent: '#ff9900',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1500&q=85',
    description: 'Холодные берега, суровые рейды и никаких поблажек.',
    items: [
      { id: 'queue', name: 'Приоритетная очередь', category: 'Привилегии', price: 199, description: 'Попадай на сервер быстрее в часы пик.' },
      { id: 'supply', name: 'Набор выжившего', category: 'Предметы', price: 249, description: 'Полезные ресурсы для начала нового вайпа.' },
    ],
  },
];

export const formatPrice = (price) => `${new Intl.NumberFormat('ru-RU').format(price)} ₽`;
export const offers = [
  { code: 'LAY10', percent: 10, minimum: 0, title: 'На любую покупку' },
  { code: 'BOOST20', percent: 20, minimum: 1000, title: 'На заказ от 1 000 ₽' },
];
