const seeds = [
  {
    id: 1,
    name: 'Томат «Чорний Принц»',
    category: 'vegetables',
    emoji: '🍅',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=700&q=80',
    germination: '98% схожість',
    desc: 'Солодкий середньостиглий сорт з насиченим смаком та м’ясистою м’якоттю.',
    price: 42,
    pack: '0.2 г (~50 нас.)'
  },
  {
    id: 2,
    name: 'Лаванда «Мунстед»',
    category: 'flowers',
    emoji: '🪻',
    image: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=700&q=80',
    germination: '95% схожість',
    desc: 'Ароматна багаторічна лаванда з компактним кущем та глибоким фіолетовим цвітом.',
    price: 58,
    pack: '0.1 г'
  },
  {
    id: 3,
    name: 'Огірок «Ніжинський»',
    category: 'vegetables',
    emoji: '🥒',
    image: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=700&q=80',
    germination: '97% схожість',
    desc: 'Легендарний хрусткий сорт, ідеальний для засолювання та свіжих салатів.',
    price: 34,
    pack: '1 г'
  },
  {
    id: 4,
    name: 'Півонія «Сара Бернар»',
    category: 'flowers',
    emoji: '🌸',
    image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=700&q=80',
    germination: '94% схожість',
    desc: 'Розкішні махрові суцвіття ніжно-рожевого відтінку з тонким ароматом.',
    price: 75,
    pack: '10 нас.'
  },
  {
    id: 5,
    name: 'Базилік «Фіолетовий Опал»',
    category: 'herbs',
    emoji: '🌿',
    image: 'https://images.unsplash.com/photo-1618164436241-4473940d1f5c?auto=format&fit=crop&w=700&q=80',
    germination: '99% схожість',
    desc: 'Пряна зелень з яскравим гвоздично-перцевим ароматом для кухні та підвіконня.',
    price: 29,
    pack: '0.5 г'
  },
  {
    id: 6,
    name: 'Перець «Каліфорнійське Диво»',
    category: 'vegetables',
    emoji: '🫑',
    image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=700&q=80',
    germination: '96% схожість',
    desc: 'Товстостінний солодкий перець з високою врожайністю у відкритому ґрунті.',
    price: 39,
    pack: '0.3 г'
  },
  {
    id: 7,
    name: 'Соняшник «Тедді Бір»',
    category: 'flowers',
    emoji: '🌻',
    image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=700&q=80',
    germination: '98% схожість',
    desc: 'Декоративний пухнастий соняшник золотистого кольору для клумб та букетів.',
    price: 45,
    pack: '15 нас.'
  },
  {
    id: 8,
    name: 'Рукола «Покер»',
    category: 'herbs',
    emoji: '🥗',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80',
    germination: '99% схожість',
    desc: 'Швидкостигла вітамінна зелень з ніжним горіхово-гірчичним присмаком.',
    price: 26,
    pack: '1 г'
  }
];

let activeCategory = 'all';
let searchQuery = '';
let cart = [];

const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const filterTabs = document.querySelectorAll('.filter-tab');
const cartOverlay = document.getElementById('cartOverlay');
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const cartCountEl = document.getElementById('cartCount');
const checkoutForm = document.getElementById('checkoutForm');
const customerNameInput = document.getElementById('customerName');
const customerPhoneInput = document.getElementById('customerPhone');
const toastEl = document.getElementById('toast');

function renderProducts() {
  const filtered = seeds.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery) ||
      item.desc.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    productsGrid.innerHTML =
      '<p style="grid-column: 1/-1; text-align:center; color: var(--text-muted); padding: 40px 0;">За вашим запитом сортів не знайдено.</p>';
    return;
  }

  productsGrid.innerHTML = filtered
    .map(
      (item, idx) => `
      <article class="product-card liquid-glass" style="animation-delay: ${idx * 60}ms">
        <div>
          <div class="product-media">
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
            <span class="germination-badge">${item.germination}</span>
          </div>
          <h3 class="product-title">${item.name}</h3>
          <p class="product-desc">${item.desc}</p>
        </div>
        <div class="product-bottom">
          <div>
            <span class="product-price">${item.price} ₴</span>
            <span class="product-pack">${item.pack}</span>
          </div>
          <button class="add-btn" data-id="${item.id}">У кошик</button>
        </div>
      </article>
    `
    )
    .join('');

  attachCardGlow();
}

function attachCardGlow() {
  document.querySelectorAll('.product-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

function addToCart(id) {
  const product = seeds.find((s) => s.id === id);
  if (!product) return;

  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  showToast(`Додано: ${product.name}`);
}

function changeQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((c) => c.id !== id);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalCount;
  cartCountEl.classList.remove('pop');
  void cartCountEl.offsetWidth;
  cartCountEl.classList.add('pop');
  cartTotalEl.textContent = `${totalPrice} ₴`;

  if (cart.length === 0) {
    cartItemsEl.innerHTML =
      '<p style="text-align:center; color: var(--text-muted); margin-top: 40px;">Кошик порожній. Оберіть насіння з каталогу 🌱</p>';
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.emoji} ${item.name}</h4>
          <span>${item.price} ₴ × ${item.qty}</span>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" data-qty-id="${item.id}" data-delta="-1">−</button>
          <span>${item.qty}</span>
          <button class="qty-btn" data-qty-id="${item.id}" data-delta="1">+</button>
        </div>
      </div>
    `
    )
    .join('');
}

// Event Listeners
filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    filterTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    activeCategory = tab.dataset.category;
    renderProducts();
  });
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderProducts();
});

productsGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.add-btn');
  if (btn) addToCart(Number(btn.dataset.id));
});

cartItemsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.qty-btn');
  if (btn) changeQty(Number(btn.dataset.qtyId), Number(btn.dataset.delta));
});

openCartBtn.addEventListener('click', () => {
  cartOverlay.classList.add('open');
  cartOverlay.setAttribute('aria-hidden', 'false');
});

closeCartBtn.addEventListener('click', () => {
  cartOverlay.classList.remove('open');
  cartOverlay.setAttribute('aria-hidden', 'true');
});

cartOverlay.addEventListener('click', (e) => {
  if (e.target === cartOverlay) {
    cartOverlay.classList.remove('open');
    cartOverlay.setAttribute('aria-hidden', 'true');
  }
});

checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (cart.length === 0) {
    showToast('Додайте хоча б один товар у кошик');
    return;
  }

  const phone = customerPhoneInput.value.trim();
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 9) {
    showToast('Введіть коректний номер телефону для зв’язку');
    customerPhoneInput.focus();
    return;
  }

  const name = customerNameInput.value.trim();
  const greeting = name ? `${name}, дякуємо!` : 'Дякуємо!';
  cart = [];
  updateCartUI();
  checkoutForm.reset();
  cartOverlay.classList.remove('open');
  cartOverlay.setAttribute('aria-hidden', 'true');
  showToast(`${greeting} Замовлення прийнято. Зв’яжемося за номером ${phone} 🌿`);
});

// Scroll Reveal Observer
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Showcase Carousel
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.c-dot');
const prevSlideBtn = document.getElementById('prevSlide');
const nextSlideBtn = document.getElementById('nextSlide');
let currentSlide = 0;

function goToSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
  dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}

if (slides.length) {
  prevSlideBtn?.addEventListener('click', () => goToSlide(currentSlide - 1));
  nextSlideBtn?.addEventListener('click', () => goToSlide(currentSlide + 1));
  dots.forEach((dot) => {
    dot.addEventListener('click', () => goToSlide(Number(dot.dataset.slide)));
  });

  setInterval(() => goToSlide(currentSlide + 1), 5500);

  document.querySelectorAll('.btn-gold[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterTabs.forEach((t) => t.classList.toggle('active', t.dataset.category === cat));
      activeCategory = cat;
      renderProducts();
    });
  });
}

renderProducts();
updateCartUI();
