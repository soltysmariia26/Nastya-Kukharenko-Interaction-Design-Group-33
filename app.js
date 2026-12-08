/**
 * «Місто вітрів» Interactive Controller
 * Hydrates icon atoms, book catalog, modals, cart drawer, and Web Audio ambient player.
 */

const ICON_PATHS = {
  plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  feather: '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  building: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
  gem: '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
  coffee: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/>',
  route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
  close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  menu: '<line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  minus: '<line x1="5" y1="12" x2="19" y2="12"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
};

const SKYLINE_PATH =
  'M0 120V88h28V54h34v34h20V38h42v50h18V66h36v22h24V18h46v70h16V48h34v40h22V28h40v60h20V58h36v30h24V12h50v76h18V46h32v42h22V62h38v26h20V32h44v56h24V52h34v36h22V24h46v64h20V60h34v28h24V40h42v48h18V68h36v20h28v32H0Z';

const BOOKS = [
  {
    id: 'mile-high',
    badge: 'Хіт продажу',
    badgeVariant: 'hit',
    kicker: 'Книга 1 • Хокей • НХЛ',
    coverImage: './assets/covers/mile-high.jpg',
    title: 'Вище неба',
    originalTitle: '(Mile High)',
    heroes: 'Зандерс та Стіві',
    tags: ['Хокей', 'Віндер і плейбой', 'Приватний джет'],
    modalTags: ['Від ненависті до кохання', 'Приватний джет'],
    shortDesc:
      'Він — головний бунтар і зірка хокейного клубу Чикаго, який не вірить у серйозні стосунки. Вона — нова бортпровідниця командного літака, яка пообіцяла собі триматися подалі від спортсменів.',
    fullSynopsis:
      'Еван Зандерс — найзухваліший нападник Чикаго, чиє життя складається з перемог, гучних заголовків і миттєвих інтрижок. Стіві — нова бортпровідниця командного джета, яка не боїться поставити зірку на місце. Десять тисяч метрів над землею перетворюють взаємну неприязнь на потяг, від якого неможливо втекти.',
    pages: '544 стор.',
    paper: 'Кремовий книжковий Munken',
    price: 440,
  },
  {
    id: 'right-move',
    badge: 'Книга 2',
    badgeVariant: 'edition',
    kicker: 'Книга 2 • Баскетбол • НБА',
    coverImage: './assets/covers/right-move.jpg',
    title: 'Правильне рішення',
    originalTitle: '(The Right Move)',
    heroes: 'Раян та Інді',
    tags: ['Баскетбол', 'Співжиття', 'Брат найкращої подруги'],
    modalTags: ['Вимушене співжиття', 'Фейкові стосунки'],
    shortDesc:
      'Холодний і закритий капітан баскетбольної команди Раян змушений ділити пентхаус із життєрадісною Інді. Щоб вразити нове керівництво клубу, їм доведеться зіграти роль закоханої пари.',
    fullSynopsis:
      'Раян Шей — капітан баскетбольної команди Чикаго, відомий своєю крижаною стриманістю. Інді — найкраща подруга його сестри, яка раптово залишається без житла. Раян погоджується пустити її у свій розкішний пентхаус, але незабаром розуміє: щоб переконати нового власника клубу у своїй відкритості, йому потрібна ідеальна «дівчина». Інді погоджується допомогти — лише на словах.',
    pages: '576 стор.',
    paper: 'Кремовий книжковий Munken',
    price: 440,
  },
  {
    id: 'caught-up',
    badge: 'Книга 3',
    badgeVariant: 'edition',
    kicker: 'Книга 3 • Бейсбол • MLB',
    coverImage: './assets/covers/caught-up.jpg',
    title: 'Спіймана',
    originalTitle: '(Caught Up)',
    heroes: 'Кай та Міллер',
    tags: ['Бейсбол', 'Батько-одинак', 'Літня няня'],
    modalTags: ['Батько-одинак', 'Літній роман'],
    shortDesc:
      'Зірка бейсболу Кай Роудс звик контролювати кожен кидок, але батьківство — зовсім інша ліга. Його рятує Міллер — бунтівна кондитерка з мішленівським досвідом, яка стає нянею його сина на літо.',
    fullSynopsis:
      'Кай Роудс — ідеальний на полі, проте розгублений удома, коли залишається сам на сам із маленьким сином. Бунтівна шеф-кондитерка Міллер Монтгомері погоджується стати літньою нянею, шукаючи перепочинок у власному житті. Теплі вечори в Чикаго вчать обох, що справжня сміливість — дозволити комусь залишитися назавжди.',
    pages: '560 стор.',
    paper: 'Кремовий книжковий Munken',
    price: 440,
  },
];

const BOXSET_ITEM = {
  id: 'boxset-trilogy',
  title: 'Колекційний бокс-сет «Місто вітрів» (3 книги + бонуси)',
  price: 1190,
};

const TRACKS = [
  {
    id: 1,
    bookLabel: 'Для книги «Вище неба»',
    title: 'Midnight Flight Over Chicago',
    mood: 'Чуттєвий нічний R&B та шум турбін',
    duration: '03:42',
    seconds: 222,
    freq: [220, 277.18, 329.63, 415.3],
  },
  {
    id: 2,
    bookLabel: 'Для книги «Правильне рішення»',
    title: 'Penthouse Rain',
    mood: 'Тепле електричне піаніно та дощ над містом',
    duration: '03:52',
    seconds: 232,
    freq: [196, 246.94, 293.66, 369.99],
  },
  {
    id: 3,
    bookLabel: 'Для книги «Спіймана»',
    title: 'Golden Summer',
    mood: 'Сонячний інді-поп уздовж набережної Мічигану',
    duration: '04:40',
    seconds: 280,
    freq: [261.63, 329.63, 392, 493.88],
  },
];

function createIconSvg(name, size = 'md', filled = false) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', filled ? 'currentColor' : 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('ds-icon', `ds-icon--${size}`);
  if (filled) svg.classList.add('ds-icon--filled');
  svg.innerHTML = ICON_PATHS[name] || ICON_PATHS.sparkles;
  return svg;
}

function hydrateIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach((slot) => {
    const name = slot.getAttribute('data-icon');
    const size = slot.getAttribute('data-size') || 'md';
    const filled = slot.getAttribute('data-filled') === 'true';
    slot.innerHTML = '';
    slot.appendChild(createIconSvg(name, size, filled));
  });

  root.querySelectorAll('[data-stars]').forEach((slot) => {
    const count = Number(slot.getAttribute('data-stars') || 5);
    const wrap = document.createElement('div');
    wrap.className = 'ds-rating-stars';
    wrap.setAttribute('role', 'img');
    wrap.setAttribute('aria-label', `Оцінка ${count} з 5`);
    for (let i = 0; i < 5; i += 1) {
      const span = document.createElement('span');
      span.className = `ds-rating-stars__item ${i < count ? 'is-filled' : ''}`;
      span.appendChild(createIconSvg('star', 'sm', i < count));
      wrap.appendChild(span);
    }
    slot.innerHTML = '';
    slot.appendChild(wrap);
  });
}

function renderSkyline() {
  const slot = document.getElementById('skyline-slot');
  if (!slot) return;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 986 120');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('ds-skyline');
  svg.innerHTML = `<path d="${SKYLINE_PATH}" fill="currentColor" />`;
  slot.appendChild(svg);
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateIcons();
  renderSkyline();

  const cart = [];
  let activeModalBook = BOOKS[1];
  let activeTrack = TRACKS[0];
  let isPlaying = false;
  let elapsedSec = 13;
  let tickTimer = null;
  let audioCtx = null;
  let ambientNodes = [];
  let toastTimer = null;

  const cartCountEl = document.getElementById('cart-count');
  const cartDrawerEl = document.getElementById('cart-drawer');
  const cartBodyEl = document.getElementById('cart-body');
  const cartFooterEl = document.getElementById('cart-footer');
  const cartTotalEl = document.getElementById('cart-total');
  const shippingTextEl = document.getElementById('cart-shipping-text');
  const shippingFillEl = document.getElementById('cart-shipping-fill');
  const checkoutForm = document.getElementById('checkout-form');
  const toastEl = document.getElementById('toast');

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
  }

  function renderBooksGrid() {
    const grid = document.getElementById('books-grid');
    if (!grid) return;
    grid.innerHTML = '';

    BOOKS.forEach((book) => {
      const card = document.createElement('article');
      card.className = 'ds-book-card';
      card.innerHTML = `
        <div class="ds-book-card__showcase">
          <div class="ds-book-card__badge">
            <span class="ds-badge ds-badge--${book.badgeVariant}">${book.badge}</span>
          </div>
          <div class="ds-book-cover ds-book-cover--sm">
            <img src="${book.coverImage}" alt="Обкладинка «${book.title}»" class="ds-book-cover__img" loading="lazy" />
            <div class="ds-book-cover__scrim" aria-hidden="true"></div>
            <div class="ds-book-cover__spine" aria-hidden="true"></div>
            <div class="ds-book-cover__overlay">
              <span class="ds-book-cover__title">${book.title}</span>
              <span class="ds-book-cover__author">Ліз Томфорд</span>
            </div>
          </div>
        </div>
        <div class="ds-book-card__body">
          <div class="ds-book-card__tags">
            ${book.tags.map((t) => `<span class="ds-badge ds-badge--tag">${t}</span>`).join('')}
          </div>
          <h3 class="ds-book-card__title">${book.title} <span class="ds-book-card__original">${book.originalTitle}</span></h3>
          <p class="ds-book-card__heroes">${book.heroes}</p>
          <p class="ds-book-card__desc">${book.shortDesc}</p>
        </div>
        <div class="ds-book-card__footer">
          <div class="ds-price ds-price--md">
            <div class="ds-price__row">
              <span class="ds-price__current">${book.price} грн</span>
              <span class="ds-price__meta">• Тверда палітурка</span>
            </div>
          </div>
          <span class="ds-book-card__stock">В наявності</span>
          <div class="ds-book-card__actions">
            <button type="button" class="ds-btn ds-btn--outline ds-btn--sm" data-details="${book.id}">
              Детальніше
            </button>
            <button type="button" class="ds-btn ds-btn--primary ds-btn--sm" data-add="${book.id}">
              <span class="ds-btn__icon" data-icon="plus" data-size="sm"></span>
              <span class="ds-btn__label">В кошик</span>
            </button>
          </div>
        </div>
      `;
      hydrateIcons(card);
      card.querySelector('[data-details]').addEventListener('click', () => openBookModal(book));
      card.querySelector('[data-add]').addEventListener('click', () => {
        addToCart({ id: book.id, title: `${book.title} ${book.originalTitle}`, price: book.price });
      });
      grid.appendChild(card);
    });
  }

  function addToCart(item) {
    const existing = cart.find((c) => c.id === item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...item, qty: 1 });
    }
    renderCart();
    showToast(`Додано до кошика: ${item.title}`);
  }

  function updateQty(id, delta) {
    const idx = cart.findIndex((c) => c.id === id);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    renderCart();
  }

  function renderCart() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    cartCountEl.textContent = String(count);
    cartTotalEl.textContent = `${total.toLocaleString('uk-UA')} грн`;

    const freeThreshold = 1000;
    const progress = Math.min(100, Math.round((total / freeThreshold) * 100));
    shippingFillEl.style.width = `${progress}%`;
    if (total >= freeThreshold) {
      shippingTextEl.textContent = 'Вітаємо! Для вас діє безкоштовна доставка Новою Поштою.';
    } else {
      const left = freeThreshold - total;
      shippingTextEl.textContent = `Додайте ще на ${left.toLocaleString('uk-UA')} грн для безкоштовної доставки`;
    }

    if (cart.length === 0) {
      cartFooterEl.hidden = true;
      cartBodyEl.innerHTML = `
        <div class="ds-drawer__empty">
          <span data-icon="cart" data-size="lg"></span>
          <p>Ваш кошик поки порожній</p>
          <button type="button" class="ds-btn ds-btn--outline ds-btn--sm" id="empty-browse-btn">
            Перейти до колекції
          </button>
        </div>
      `;
      hydrateIcons(cartBodyEl);
      cartBodyEl.querySelector('#empty-browse-btn').addEventListener('click', closeCart);
      return;
    }

    cartFooterEl.hidden = false;
    const list = document.createElement('ul');
    list.className = 'ds-drawer__list';
    cart.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'ds-drawer__item';
      li.innerHTML = `
        <div class="ds-drawer__item-info">
          <span class="ds-drawer__item-title">${item.title}</span>
          <span class="ds-drawer__item-price">${(item.price * item.qty).toLocaleString('uk-UA')} грн</span>
        </div>
        <div class="ds-drawer__qty">
          <button type="button" data-dec="${item.id}" aria-label="Зменшити кількість"><span data-icon="minus" data-size="sm"></span></button>
          <span>${item.qty}</span>
          <button type="button" data-inc="${item.id}" aria-label="Збільшити кількість"><span data-icon="plus" data-size="sm"></span></button>
          <button type="button" class="ds-drawer__remove-btn" data-del="${item.id}" aria-label="Видалити"><span data-icon="trash" data-size="sm"></span></button>
        </div>
      `;
      hydrateIcons(li);
      li.querySelector('[data-dec]').addEventListener('click', () => updateQty(item.id, -1));
      li.querySelector('[data-inc]').addEventListener('click', () => updateQty(item.id, 1));
      li.querySelector('[data-del]').addEventListener('click', () => updateQty(item.id, -item.qty));
      list.appendChild(li);
    });
    cartBodyEl.innerHTML = '';
    cartBodyEl.appendChild(list);
  }

  function openCart() {
    cartDrawerEl.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('close-cart-btn').focus();
  }

  function closeCart() {
    cartDrawerEl.hidden = true;
    document.body.style.overflow = '';
  }

  function openBookModal(book) {
    activeModalBook = book;
    document.getElementById('book-modal-kicker').textContent = book.kicker;
    document.getElementById('book-modal-title').textContent = `${book.title} ${book.originalTitle}`;
    document.getElementById('book-modal-heroes').textContent = `Головні герої: ${book.heroes}`;
    document.getElementById('book-modal-tags').innerHTML = book.modalTags
      .map((t) => `<span class="ds-badge ds-badge--tag">${t}</span>`)
      .join('');
    document.getElementById('book-modal-synopsis').textContent = book.fullSynopsis;
    document.getElementById('book-modal-pages').textContent = book.pages;
    document.getElementById('book-modal-paper').textContent = book.paper;
    document.getElementById('book-modal-price').textContent = `${book.price} грн`;
    document.getElementById('book-modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function openExcerptModal() {
    document.getElementById('excerpt-modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    document.getElementById('book-modal').hidden = true;
    document.getElementById('excerpt-modal').hidden = true;
    closeCart();
  }

  // Web Audio ambient pad synthesis (no external mp3 required)
  function stopAmbientAudio() {
    ambientNodes.forEach((node) => {
      try {
        node.stop?.();
        node.disconnect?.();
      } catch (_) {}
    });
    ambientNodes = [];
  }

  function startAmbientAudio(freqs) {
    stopAmbientAudio();
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const master = audioCtx.createGain();
    master.gain.value = 0.04;
    master.connect(audioCtx.destination);
    ambientNodes.push(master);

    freqs.forEach((f, idx) => {
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      filter.type = 'lowpass';
      filter.frequency.value = 520;
      osc.connect(filter);
      filter.connect(master);
      osc.start();
      ambientNodes.push(osc, filter);
    });
  }

  function updatePlayerUI() {
    document.getElementById('player-book-label').textContent = activeTrack.bookLabel;
    document.getElementById('player-track-title').textContent = activeTrack.title;
    document.getElementById('player-track-mood').textContent = activeTrack.mood;
    document.getElementById('player-time-current').textContent = formatTime(elapsedSec);
    document.getElementById('player-time-total').textContent = activeTrack.duration;

    const pct = Math.min(100, Math.round((elapsedSec / activeTrack.seconds) * 100));
    document.getElementById('player-progress-fill').style.width = `${pct}%`;
    document.getElementById('player-progress-bar').setAttribute('aria-valuenow', String(pct));

    const playBtn = document.getElementById('player-toggle-btn');
    playBtn.innerHTML = '';
    playBtn.appendChild(createIconSvg(isPlaying ? 'pause' : 'play', 'md', true));
    playBtn.setAttribute('aria-label', isPlaying ? 'Пауза' : 'Відтворити трек');

    const tracksWrap = document.getElementById('player-tracks');
    tracksWrap.innerHTML = '';
    TRACKS.forEach((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ds-track-row ${t.id === activeTrack.id ? 'is-active' : ''}`;
      btn.setAttribute('aria-pressed', String(t.id === activeTrack.id));
      btn.innerHTML = `
        <span class="ds-track-row__left">
          <span class="ds-track-row__num">${t.id}</span>
          <span class="ds-track-row__title">${t.title}</span>
        </span>
        <span class="ds-track-row__duration">${t.duration}</span>
      `;
      btn.addEventListener('click', () => {
        activeTrack = t;
        elapsedSec = 0;
        if (isPlaying) startAmbientAudio(activeTrack.freq);
        updatePlayerUI();
      });
      tracksWrap.appendChild(btn);
    });
  }

  function togglePlayback() {
    isPlaying = !isPlaying;
    clearInterval(tickTimer);
    if (isPlaying) {
      startAmbientAudio(activeTrack.freq);
      tickTimer = setInterval(() => {
        elapsedSec = (elapsedSec + 1) % activeTrack.seconds;
        updatePlayerUI();
      }, 1000);
    } else {
      stopAmbientAudio();
    }
    updatePlayerUI();
  }

  // Wire event listeners
  document.getElementById('open-cart-btn').addEventListener('click', openCart);
  document.getElementById('close-cart-btn').addEventListener('click', closeCart);
  document.getElementById('open-excerpt-btn').addEventListener('click', openExcerptModal);
  document.getElementById('book-modal-add-btn').addEventListener('click', () => {
    addToCart({
      id: activeModalBook.id,
      title: `${activeModalBook.title} ${activeModalBook.originalTitle}`,
      price: activeModalBook.price,
    });
    closeAllModals();
    openCart();
  });
  document.getElementById('excerpt-add-btn').addEventListener('click', () => {
    const firstBook = BOOKS[0];
    addToCart({
      id: firstBook.id,
      title: `${firstBook.title} ${firstBook.originalTitle}`,
      price: firstBook.price,
    });
    closeAllModals();
    openCart();
  });
  document.getElementById('order-boxset-btn').addEventListener('click', () => {
    addToCart(BOXSET_ITEM);
    openCart();
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  ['book-modal', 'excerpt-modal'].forEach((id) => {
    const el = document.getElementById(id);
    el.addEventListener('click', (e) => {
      if (e.target === el) closeAllModals();
    });
  });

  cartDrawerEl.addEventListener('click', (e) => {
    if (e.target === cartDrawerEl) closeCart();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  // Mobile menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');
  menuBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.innerHTML = '';
    menuBtn.appendChild(createIconSvg(isOpen ? 'close' : 'menu', 'md'));
  });
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.innerHTML = '';
      menuBtn.appendChild(createIconSvg('menu', 'md'));
    });
  });

  // Player controls
  document.getElementById('player-toggle-btn').addEventListener('click', togglePlayback);
  document.getElementById('player-progress-bar').addEventListener('click', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    elapsedSec = Math.round(ratio * activeTrack.seconds);
    updatePlayerUI();
  });

  // Checkout submit
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('checkout-name').value.trim();
    cart.length = 0;
    renderCart();
    cartBodyEl.innerHTML = `
      <div class="ds-drawer__success">
        <strong>Замовлення оформлено!</strong>
        <span>Дякуємо, ${name || 'читачко'}! Ми вже готуємо ваше колекційне видання «Місто вітрів» до відправки Новою Поштою.</span>
      </div>
    `;
    showToast('Замовлення успішно оформлено!');
  });

  renderBooksGrid();
  renderCart();
  updatePlayerUI();
});
