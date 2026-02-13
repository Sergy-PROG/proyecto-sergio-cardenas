// ====== DATOS DEL SISTEMA ======
const entityData = {
  name: 'SoundFlow Studio Manager',
  description: 'Sistema para gestionar cabinas, equipos, técnicos y sesiones de grabación musical.',
  identifier: 'STUDIO-51',

  contact: {
    email: 'admin@soundflowstudio.com',
    phone: '+57 300 123 4567',
    location: 'Bogotá, Colombia'
  },

  items: [
    { name: 'Reserva de cabinas', level: 95 },
    { name: 'Control de equipos', level: 90 },
    { name: 'Gestión de técnicos', level: 85 },
    { name: 'Historial de sesiones', level: 88 },
    { name: 'Facturación', level: 80 },
    { name: 'Monitoreo en tiempo real', level: 75 }
  ],

  links: [
    { platform: 'Instagram', url: '#', icon: '📸' },
    { platform: 'YouTube', url: '#', icon: '🎥' },
    { platform: 'Web', url: '#', icon: '🌐' }
  ],

  stats: {
    total: 12,
    active: 7,
    rating: 4.9,
    custom: 320
  }
};

// ====== REFERENCIAS DOM ======
const studioName = document.getElementById('studioName');
const studioId = document.getElementById('studioId');
const studioLocation = document.getElementById('studioLocation');
const studioDescription = document.getElementById('studioDescription');
const studioEmail = document.getElementById('studioEmail');
const studioPhone = document.getElementById('studioPhone');
const itemsList = document.getElementById('itemsList');
const statsContainer = document.getElementById('statsContainer');
const linksContainer = document.getElementById('linksContainer');
const themeToggle = document.getElementById('themeToggle');
const copyBtn = document.getElementById('copyBtn');
const toggleItemsBtn = document.getElementById('toggleItemsBtn');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// ====== RENDER BÁSICO ======
const renderBasicInfo = () => {
  const { name, description, identifier, contact } = entityData;

  studioName.textContent = name;
  studioId.textContent = `Código: ${identifier}`;
  studioLocation.textContent = `📍 ${contact.location}`;
  studioDescription.textContent = description;
  studioEmail.textContent = contact.email;
  studioPhone.textContent = contact.phone;
};

// ====== ITEMS ======
const renderItems = (showAll = false) => {
  const { items } = entityData;
  const visible = showAll ? items : items.slice(0, 4);

  itemsList.innerHTML = visible.map(({ name, level }) => `
    <div class="skill-item">
      <div class="item-name">${name}</div>
      <div class="level-bar">
        <div class="level-fill" style="width:${level}%"></div>
      </div>
      <small>${level}%</small>
    </div>
  `).join('');
};

let showingAllItems = false;

const handleToggleItems = () => {
  showingAllItems = !showingAllItems;
  renderItems(showingAllItems);
  toggleItemsBtn.textContent = showingAllItems ? 'Mostrar menos' : 'Mostrar más';
};

// ====== LINKS ======
const renderLinks = () => {
  linksContainer.innerHTML = entityData.links.map(link => `
    <a class="social-link" href="${link.url}" target="_blank">
      ${link.icon} ${link.platform}
    </a>
  `).join('');
};

// ====== STATS ======
const renderStats = () => {
  const { stats } = entityData;

  const statsArray = [
    { label: 'Cabinas', value: stats.total },
    { label: 'Sesiones Activas', value: stats.active },
    { label: 'Rating', value: stats.rating },
    { label: 'Sesiones/Mes', value: stats.custom }
  ];

  statsContainer.innerHTML = statsArray.map(stat => `
    <div class="stat-item">
      <span class="stat-value">${stat.value}</span>
      <span class="stat-label">${stat.label}</span>
    </div>
  `).join('');
};

// ====== TEMA ======
const toggleTheme = () => {
  const current = document.documentElement.dataset.theme;
  const newTheme = current === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = newTheme;
  themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', newTheme);
};

const loadTheme = () => {
  const saved = localStorage.getItem('theme') ?? 'light';
  document.documentElement.dataset.theme = saved;
  themeToggle.textContent = saved === 'dark' ? '☀️' : '🌙';
};

// ====== COPIAR ======
const showToast = message => {
  toastMessage.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'),10000);
};

const copyInfo = () => {
  const { name, description, contact } = entityData;
  const text = `${name}\n${description}\nContacto: ${contact.email}`;
  navigator.clipboard.writeText(text);
  showToast('Información copiada');
};

// ====== EVENT LISTENERS (PUNTO 10) ======
themeToggle.addEventListener('click', toggleTheme);
copyBtn.addEventListener('click', copyInfo);
toggleItemsBtn.addEventListener('click', handleToggleItems);

// ====== INIT ======
const init = () => {
  loadTheme();
  renderBasicInfo();
  renderItems();
  renderLinks();
  renderStats();
};

init();
