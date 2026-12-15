import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom';
import { ArrowDownRight, ArrowRight, Check, ChevronDown, Gamepad2, Menu, Minus, Moon, Plus, Search, ShieldCheck, ShoppingBag, Sparkles, Sun, Trash2, UserRound, X } from 'lucide-react';
import { formatPrice, servers } from './data.js';

const themeKey = 'laybase-theme';
const profileKey = 'laybase-profile';

function Header({ count, theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/"><span className="brand-mark"><Gamepad2 size={20} /></span><span>lay<span>base</span><i>.</i></span></Link>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={menuOpen} aria-controls="main-navigation">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        <nav id="main-navigation" className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Основная навигация"><NavLink to="/" end onClick={() => setMenuOpen(false)}>Главная</NavLink><NavLink to="/servers" onClick={() => setMenuOpen(false)}>Сервера</NavLink>
          <NavLink to="/promotions" onClick={() => setMenuOpen(false)}>Акции</NavLink>
          <NavLink to="/cart" onClick={() => setMenuOpen(false)}>Корзина ({count})</NavLink>
        </nav>
        <div className="header-actions"><button className="theme-toggle" onClick={toggleTheme} title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'} aria-label="Переключить тему"><span>{theme === 'dark' ? <Moon size={14} /> : <Sun size={15} />}</span></button><Link className="profile-link" to="/account" aria-label="Личный кабинет"><UserRound size={18} /><span>Кабинет</span></Link></div>
      </div>
    </header>
  );
}

function Footer() {
  return <footer className="footer"><div className="footer-inner"><Link className="brand footer-brand" to="/"><span className="brand-mark"><Gamepad2 size={17} /></span><span>lay<span>base</span><i>.</i></span></Link><span>Играй. Поддерживай. Развивайся.</span><span>© 2025 LAYBASE</span></div></footer>;
}

function ServerCard({ server, index = 0 }) {
  const imageBase = server.image.replace(/([?&])w=\d+/, '$1w=640');
  const src640 = imageBase.replace(/w=640/, 'w=640');
  const src960 = server.image.replace(/w=1500/, 'w=960');
  const src1500 = server.image;
  return <Link className="server-card" to={`/servers/${server.id}`} style={{ '--server-image': `url("${server.image}")`, '--server-accent': server.accent, '--delay': `${index * 70}ms` }}><div className="server-image"><picture><source srcSet={`${src640} 640w, ${src960} 960w, ${src1500} 1500w`} sizes="(max-width: 640px) calc(100vw - 36px), (max-width: 900px) 50vw, 33vw" /><img src={src1500} alt={`Обложка сервера ${server.name}`} loading="lazy" /></picture><span className="online"><i /> Онлайн</span><span className="card-arrow"><ArrowDownRight size={18} /></span></div><div className="server-info"><span className="eyebrow">{server.game}</span><h3>{server.name}</h3><div className="server-meta"><span>{server.mode}</span><span>{server.players} игроков</span></div></div></Link>;
}

function HomePage() {
  return <main>
    <section className="hero"><div className="hero-image" /><div className="hero-content page-width"><div className="hero-copy"><span className="eyebrow hero-label"><i /> МЕСТО ДЛЯ ТВОЕГО СЛЕДУЮЩЕГО УРОВНЯ</span><h1>Твоя игра.<br />Твои <em>правила.</em></h1><p>Официальные магазины игровых серверов в одном месте. Найди своё комьюнити и поддержи тех, с кем хочется играть.</p><div className="hero-actions"><Link className="button primary-button" to="/servers">Найти сервер <ArrowRight size={17} /></Link><a className="text-link" href="#how">Как это работает <ArrowDownRight size={16} /></a></div><div className="player-note"><span className="avatar-stack"><i>J</i><i>M</i><i>A</i><i>+</i></span><span><b>12 000+</b> игроков уже с нами</span></div></div><span className="hero-side">НЕ ПРОСТО ДОНАТ<br />ВКЛАД В СВОЙ МИР</span><span className="hero-number">01 <i>/</i> 04</span></div></section>
    <section className="stats"><div className="page-width stats-grid"><div><b>48<span>+</span></b><small>проверенных серверов</small></div><div><b>12<span>к</span></b><small>игроков в сообществе</small></div><div><b>100<span>%</span></b><small>покупки напрямую у сервера</small></div><div className="stats-safe"><ShieldCheck size={18} /><small>Магазины подключены<br />напрямую к серверам</small></div></div></section>
    <section className="featured page-width"><div className="section-heading"><div><span className="eyebrow">ВЫБИРАЙ СВОЙ МИР</span><h2>С чего начнём?</h2></div><Link className="text-link" to="/servers">Все сервера <ArrowRight size={16} /></Link></div><div className="server-grid">{servers.slice(0, 3).map((server, index) => <ServerCard key={server.id} server={server} index={index} />)}</div></section>
    <section className="how" id="how"><div className="page-width how-grid"><div className="how-intro"><span className="eyebrow">ПОДДЕРЖАТЬ ЛЮБИМЫЙ СЕРВЕР</span><h2>Пара шагов<br />до <em>нового уровня.</em></h2><p>Выбери сервер, найди подходящий набор и возвращайся в игру с приятным бонусом.</p><Link className="button dark-button" to="/servers">Выбрать сервер <ArrowRight size={16} /></Link></div><div className="steps"><article><span>01</span><div><h3>Найди своё комьюнити</h3><p>Выбери игру и сервер по стилю, онлайну и атмосфере.</p></div><Search size={18} /></article><article><span>02</span><div><h3>Выбери то, что нужно</h3><p>Привилегии, внутриигровая валюта и полезные предметы.</p></div><ShoppingBag size={18} /></article><article><span>03</span><div><h3>Возвращайся в игру</h3><p>Покупка появится в игре после подтверждения платежа.</p></div><Check size={18} /></article></div></div></section>
    <section className="closing page-width"><span><Sparkles size={17} /> ТВОЯ СЛЕДУЮЩАЯ ИСТОРИЯ НАЧИНАЕТСЯ ЗДЕСЬ</span><Link to="/servers">Исследовать сервера <ArrowRight size={17} /></Link></section>
  </main>;
}

function CatalogPage() {
  const [query, setQuery] = useState('');
  const [game, setGame] = useState('Все игры');
  const filtered = servers.filter((server) => server.name.toLowerCase().includes(query.trim().toLowerCase()) && (game === 'Все игры' || server.game === game));
  return <main className="catalog page-width"><div className="breadcrumbs"><Link to="/">Главная</Link><span>/</span><span>Сервера</span></div><div className="catalog-title"><div><span className="eyebrow">ИГРАЙ НА СВОИХ УСЛОВИЯХ</span><h1>Выбирай <em>сервер.</em></h1><p>Найди мир, в который захочется возвращаться.</p></div><span className="server-count"><b>{String(filtered.length).padStart(2, '0')}</b> СЕРВЕРА</span></div><div className="filters"><label className="search-field"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Поиск по названию сервера" aria-label="Поиск по названию сервера" />{query && <button onClick={() => setQuery('')} aria-label="Очистить поиск"><X size={16} /></button>}</label><label className="game-select"><select value={game} onChange={(event) => setGame(event.target.value)} aria-label="Фильтр по игре"><option>Все игры</option><option>Minecraft</option><option>GTA V</option><option>Rust</option></select><ChevronDown size={16} /></label></div>{filtered.length ? <div className="server-grid catalog-grid">{filtered.map((server, index) => <ServerCard key={server.id} server={server} index={index} />)}</div> : <div className="empty-results"><Search size={24} /><h2>Серверы не найдены</h2><p>Попробуй изменить запрос или фильтр.</p><button className="button outline-button" onClick={() => { setQuery(''); setGame('Все игры'); }}>Сбросить фильтры</button></div>}<p className="catalog-note"><ShieldCheck size={17} /> Магазины подключены напрямую к администрациям серверов</p></main>;
}

const offers = [
  { code: 'LAY10', percent: 10, minimum: 0, title: 'На любую покупку' },
  { code: 'BOOST20', percent: 20, minimum: 1000, title: 'На заказ от 1 000 ₽' },
];

function Promotions({ offer, setOffer }) {
  return <main className="page-width deals">
    <span className="eyebrow">LAYBASE / МАГАЗИН</span>
    <h1>Акции</h1>
    <p>Выбери один промокод для всей корзины. Скидки не суммируются.</p>
    <div className="offers">{offers.map(deal =>
      <article key={deal.code}>
        <strong>−{deal.percent}%</strong>
        <h2>{deal.title}</h2>
        <code>{deal.code}</code>
        <Link className="button primary-button" to="/cart" onClick={() => setOffer(deal)}>
          {offer === deal ? 'В корзину' : 'Выбрать промокод'} <ArrowRight size={16}/>
        </Link>
      </article>
    )}</div>
  </main>;
}

function PromoForm({ total, offer, setOffer, discount }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  function apply(event) {
    event.preventDefault();
    const deal = offers.find(item => item.code === code.trim().toUpperCase());
    if (!deal) return setError('Промокод не найден');
    setOffer(deal);
    setCode('');
    setError('');
  }
  return <section className="promo">
    <Link to="/promotions">Посмотреть акции →</Link>
    <form onSubmit={apply}>
      <input aria-label="Промокод" placeholder="Промокод" value={code}
        onChange={event => { setCode(event.target.value); setError(''); }}/>
      <button>Применить</button>
    </form>
    {error && <span role="alert">{error}</span>}
    {offer && <div role="status">
      <button aria-label="Удалить промокод" onClick={() => { setOffer(null); setError(''); }}><X size={16}/></button>
      <b>{offer.code} · −{offer.percent}%</b>
      <p>{total < offer.minimum
        ? 'До скидки осталось ' + formatPrice(offer.minimum - total)
        : 'Скидка ' + formatPrice(discount)}</p>
    </div>}
  </section>;
}

function Cart({ items, changeItem, offer, setOffer, close, mobile = false }) {
  const count = items.reduce((total, item) => total + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = offer && total >= offer.minimum ? Math.round(total * offer.percent) / 100 : 0;
  const promo = <PromoForm {...{ total, offer, setOffer, discount }} />;
  return <aside className={`cart ${mobile ? 'cart-mobile' : ''}`}><div className="cart-heading"><div><span className="eyebrow">ТВОЯ ПОКУПКА</span><h2>Корзина <span>{String(count).padStart(2, '0')}</span></h2></div>{mobile && <button className="close-cart" onClick={close} aria-label="Закрыть корзину"><X size={19} /></button>}</div>{items.length ? <><div className="cart-items">{items.map((item) => <article className="cart-item" key={item.key}><div><small>{item.server}</small><b>{item.name}</b><strong>{formatPrice(item.price)}</strong></div><div className="quantity"><button onClick={() => changeItem(item.key, -1)} aria-label="Уменьшить количество"><Minus size={12} /></button><span>{item.quantity}</span><button onClick={() => changeItem(item.key, 1)} aria-label="Увеличить количество"><Plus size={12} /></button><button className="remove" onClick={() => changeItem(item.key, 0, true)} aria-label="Удалить товар"><Trash2 size={13} /></button></div></article>)}</div>{promo}<div className="cart-total"><span>Итого</span><b>{formatPrice(total - discount)}</b></div><button className="button primary-button checkout" onClick={() => window.alert('Это демонстрационный магазин: оплата пока не подключена.')}>Перейти к оплате <ArrowRight size={16} /></button><small className="secure"><ShieldCheck size={14} /> Безопасная оплата сервера</small></> : <><div className="cart-empty"><ShoppingBag size={22} /><b>Корзина пока пуста</b><p>Добавь товары из магазина сервера.</p><Link className="button primary-button" to="/servers">Выбрать сервер</Link></div>{promo}</>}</aside>;
}

function ServerPage({ cart, setCart, ...controls }) {
  const { serverId } = useParams();
  const [category, setCategory] = useState('Все товары');
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const server = servers.find((item) => item.id === serverId);
  if (!server) return <main className="not-found page-width"><h1>Сервер не найден</h1><Link className="text-link" to="/servers">Вернуться в каталог <ArrowRight size={16} /></Link></main>;
  const categories = ['Все товары', ...new Set(server.items.map((item) => item.category))];
  const visibleItems = category === 'Все товары' ? server.items : server.items.filter((item) => item.category === category);
  const addItem = (product) => {
    const key = `${server.id}-${product.id}`;
    setCart((current) => {
      const found = current.find((item) => item.key === key);
      return found ? current.map((item) => item.key === key ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { ...product, key, server: server.name, quantity: 1 }];
    });
    setNotice(`${product.name} добавлен в корзину`);
    window.setTimeout(() => setNotice(''), 2200);
  };
  return <main className="server-page"><section className="server-banner" style={{ '--banner-image': `url("${server.image}")` }}><div className="banner-overlay" /><div className="page-width banner-content"><div className="breadcrumbs light-crumbs"><Link to="/">Главная</Link><span>/</span><Link to="/servers">Сервера</Link><span>/</span><span>{server.name}</span></div><div className="banner-title"><span className="online"><i /> Онлайн · {server.players} игроков</span><small>{server.game} / {server.mode}</small><h1>{server.name}</h1><p>{server.description}</p></div><span className="banner-index">SERVER / {server.id.toUpperCase()}</span></div></section><div className="page-width shop-layout"><section className="shop-main"><div className="shop-heading"><div><span className="eyebrow">МАГАЗИН СЕРВЕРА</span><h2>Выбери своё <em>усиление.</em></h2></div><button className="mobile-cart-button" onClick={() => setCartOpen(true)}><ShoppingBag size={17} /> Корзина <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span></button></div><div className="category-tabs" aria-label="Фильтр товаров по категории">{categories.map((item) => <button key={item} type="button" aria-pressed={category === item} className={category === item ? 'selected' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="product-list">{visibleItems.map((product, index) => <article className="product-row" key={product.id} style={{ '--delay': `${index * 55}ms` }}><span className="product-icon"><Sparkles size={18} /></span><div className="product-description"><small>{product.category}</small><h3>{product.name}</h3><p>{product.description}</p></div><div className="product-buy"><b>{formatPrice(product.price)}</b><button className="button primary-button add-button" onClick={() => addItem(product)}><Plus size={15} /><span>В корзину</span></button></div></article>)}</div><p className="shop-note"><ShieldCheck size={17} /> Оплата и выдача товара выполняются администрацией {server.name}.</p></section><Cart items={cart} {...controls} /></div>{cartOpen && <div className="cart-backdrop" onClick={() => setCartOpen(false)}><div onClick={(event) => event.stopPropagation()}><Cart items={cart} {...controls} close={() => setCartOpen(false)} mobile /></div></div>}{notice && <div className="toast"><Check size={16} />{notice}</div>}</main>;
}

function AccountPage() {
  const [profile, setProfile] = useState(() => {
    try { return JSON.parse(localStorage.getItem(profileKey)) || {}; } catch { return {}; }
  });
  const [message, setMessage] = useState('');
  const update = (event) => setProfile({ ...profile, [event.target.name]: event.target.value });
  const save = (event) => {
    event.preventDefault();
    try { localStorage.setItem(profileKey, JSON.stringify(profile)); setMessage('Данные сохранены'); }
    catch { setMessage('Не получилось сохранить данные в браузере'); }
  };
  return <main className="account page-width"><div className="breadcrumbs"><Link to="/">Главная</Link><span>/</span><span>Личный кабинет</span></div><div className="account-heading"><span className="account-avatar"><UserRound size={24} /></span><div><span className="eyebrow">ТВОЁ ПРОСТРАНСТВО</span><h1>Личный кабинет</h1><p>Информация хранится только в этом браузере.</p></div></div><div className="account-layout"><nav className="account-nav"><span>АККАУНТ</span><a className="active" href="#profile"><UserRound size={16} />Профиль</a><a href="#security"><ShieldCheck size={16} />Безопасность</a></nav><section className="profile-panel" id="profile"><div className="profile-title"><div><h2>Личные данные</h2><p>Укажи данные для связи с администрацией серверов.</p></div><span><i /> ЛОКАЛЬНЫЙ ПРОФИЛЬ</span></div><form onSubmit={save}><div className="form-row"><label>Имя<input name="firstName" value={profile.firstName || ''} onChange={update} placeholder="Например, Алексей" autoComplete="given-name" /></label><label>Фамилия<input name="lastName" value={profile.lastName || ''} onChange={update} placeholder="Например, Иванов" autoComplete="family-name" /></label></div><label>Электронная почта<input type="email" name="email" value={profile.email || ''} onChange={update} placeholder="you@example.com" autoComplete="email" /></label><label>Игровой никнейм<input name="nickname" value={profile.nickname || ''} onChange={update} placeholder="Твой ник в игре" /></label><div className="form-submit"><span>{message}</span><button className="button primary-button">Сохранить данные <ArrowRight size={16} /></button></div></form></section></div></main>;
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem(themeKey) || 'dark');
  const [cart, setCart] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('laybase-cart'));
      return Array.isArray(saved) ? saved : [];
    } catch { return []; }
  });
  const [offer, setOffer] = useState(() => offers.find(deal => deal.code === localStorage.getItem('laybase-code')));
  useEffect(() => {
    localStorage.setItem('laybase-cart', JSON.stringify(cart));
    localStorage.setItem('laybase-code', offer?.code || '');
  }, [cart, offer]);
  const changeItem = (key, amount, remove = false) => setCart((current) => remove ? current.filter((item) => item.key !== key) : current.map((item) => item.key === key ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item));
  const controls = { changeItem, offer, setOffer };

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.add('theme-changing');
    setTheme(next);
    localStorage.setItem(themeKey, next);
    window.setTimeout(() => document.documentElement.classList.remove('theme-changing'), 650);
  };
  return <><a className="skip-link" href="#main-content">Перейти к основному содержимому</a><Header count={cart.reduce((sum, item) => sum + item.quantity, 0)} theme={theme} toggleTheme={toggleTheme} /><div id="main-content"><Routes><Route path="/" element={<HomePage />} /><Route path="/servers" element={<CatalogPage />} /><Route path="/servers/:serverId" element={<ServerPage {...controls} cart={cart} setCart={setCart} />} />
    <Route path="/promotions" element={<Promotions offer={offer} setOffer={setOffer} />} />
    <Route path="/cart" element={<main className="page-width basket"><Cart items={cart} {...controls} /></main>} />
    <Route path="/account" element={<AccountPage />} /><Route path="*" element={<main className="not-found page-width"><span className="eyebrow">404 / СТРАНИЦА НЕ НАЙДЕНА</span><h1>Кажется, здесь пусто.</h1><Link className="button primary-button" to="/">На главную <ArrowRight size={16} /></Link></main>} /></Routes></div><Footer /></>;
}