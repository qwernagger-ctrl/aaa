
const users = [
  { username: 'ami', password: '111', name: 'Амели', email: 'ami@example.com' },
  { username: 'demo', password: 'demo123', name: 'Demo User', email: 'demo@baztech.kz' }
];


if (document.getElementById('loginForm')) {
  const form = document.getElementById('loginForm');
  const msg = document.getElementById('message');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
      msg.textContent = 'Неверный логин или пароль';
      return;
    }

    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('cart', JSON.stringify([]));
    window.location.href = 'account.html';
  });
}


if (document.body.classList.contains('account-body')) {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  if (!user) window.location.href = 'index.html';

  const content = document.getElementById('contentArea');
  const tabs = {
    profile: document.getElementById('tabProfile'),
    orders: document.getElementById('tabOrders'),
    settings: document.getElementById('tabSettings')
  };

  showProfile();
  tabs.profile.onclick = () => { activate(tabs.profile); showProfile(); };
  tabs.orders.onclick = () => { activate(tabs.orders); showOrders(); };
  tabs.settings.onclick = () => { activate(tabs.settings); showSettings(); };

  document.getElementById('logout').onclick = () => {
    localStorage.removeItem('user');
    window.location.href = 'index.html';
  };

  document.getElementById('toCatalog').onclick = () => {
    activate(null);
    showCatalog();
  };

  
  function activate(el) {
    document.querySelectorAll('.account-menu li').forEach(li => li.classList.remove('active'));
    if (el) el.classList.add('active');
  }

  function showProfile() {
    content.innerHTML = `
      <h2>Добро пожаловать, ${user.name}!</h2>
      <div class="profile-card">
        <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" class="avatar" alt="">
        <div>
          <p><b>Имя:</b> ${user.name}</p>
          <p><b>Email:</b> ${user.email}</p>
        </div>
      </div>
    `;
  }

  function showOrders() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (cart.length === 0) {
      content.innerHTML = `
        <h2>Мои заказы</h2>
        <p class="muted">Пока заказов нет. Добавь товары в корзину 🛒</p>
        <div class="order-placeholder">
          <img src="https://cdn-icons-png.flaticon.com/512/869/869636.png" width="120">
        </div>
      `;
      return;
    }

    let sum = cart.reduce((s, p) => s + p.price, 0);
    content.innerHTML = `
      <h2>Мои заказы</h2>
      <div class="grid">
        ${cart.map(p => `
          <div class="product">
            <img src="${p.img}" alt="">
            <div><b>${p.title}</b></div>
            <div class="price">${p.price.toLocaleString()} ₸</div>
          </div>
        `).join('')}
      </div>
      <p><b>Итого:</b> ${sum.toLocaleString()} ₸</p>
    `;
  }

  function showSettings() {
    content.innerHTML = `
      <h2>Настройки профиля</h2>
      <form class="settings-form">
        <label>Имя <input type="text" id="setName" value="${user.name}"></label>
        <label>Email <input type="email" id="setEmail" value="${user.email}"></label>
        <button class="btn" type="button" id="saveBtn">Сохранить</button>
        <p id="saveMsg" class="msg"></p>
      </form>
    `;

    document.getElementById('saveBtn').onclick = () => {
      const newName = document.getElementById('setName').value.trim();
      const newEmail = document.getElementById('setEmail').value.trim();
      user.name = newName;
      user.email = newEmail;
      localStorage.setItem('user', JSON.stringify(user));
      document.getElementById('saveMsg').textContent = 'Изменения сохранены ✅';
    };
  }

  function showCatalog() {
    const products = [
      {
        title: 'Ноутбук Vertex 14',
        price: 619000,
        img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800'
      },
      {
        title: 'Смартфон Aurora X',
        price: 299000,
        img: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=800' // исправлено
      },
      {
        title: 'Наушники про макс или как там',
        price: 719000,
        img: 'https://media.istockphoto.com/id/90686992/photo/headphones-2.jpg?s=1024x1024&w=is&k=20&c=SaNwiFu-Dht5LXtA8SBGP8x9oZ9Z7jh5NDc9OrVxJPo='
      }
      
    ];

    content.innerHTML = `
      <h2>Каталог техники</h2>
      <div class="grid">
        ${products.map((p, i) => `
          <div class="product">
            <img src="${p.img}" alt="${p.title}">
            <div><b>${p.title}</b></div>
            <div class="price">${p.price.toLocaleString()} ₸</div>
            <button class="btn" data-index="${i}">Добавить в корзину</button>
          </div>
        `).join('')}
      </div>
      <p class="muted small" style="margin-top:15px;">🛒 Перейди в «Мои заказы», чтобы увидеть добавленные товары</p>
    `;

    document.querySelectorAll('.product .btn').forEach(btn => {
      btn.onclick = () => {
        const i = btn.dataset.index;
        addToCart(products[i]);
        btn.textContent = 'Добавлено ✅';
        setTimeout(() => (btn.textContent = 'Добавить в корзину'), 1200);
      };
    });
  }

  function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
  }
}