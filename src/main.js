import './styles.css';
import defaultRoadmap from './roadmap-default.js';

const app = document.querySelector('#app');
const root = document.documentElement;
const isAdminRoute = window.location.pathname.replace(/\/+$/, '') === '/admin';

function setNoIndex() {
  let robots = document.querySelector('meta[name="robots"]');
  if (!robots) {
    robots = document.createElement('meta');
    robots.name = 'robots';
    document.head.append(robots);
  }
  robots.content = 'noindex,nofollow';
}

function setTheme() {
  try {
    const savedTheme = localStorage.getItem('modai-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') root.dataset.theme = savedTheme;
  } catch {
    // Theme storage is optional.
  }
}

function addThemeToggle() {
  const button = document.querySelector('.theme-toggle');
  if (!button) return;

  const updateLabel = () => {
    button.setAttribute(
      'aria-label',
      root.dataset.theme === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'
    );
  };
  updateLabel();
  button.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('modai-theme', next);
    } catch {
      // Theme storage is optional.
    }
    updateLabel();
  });
}

function makeElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function isRoadmap(value) {
  return Boolean(
    value &&
    typeof value.launchDate === 'string' &&
    Array.isArray(value.categories) &&
    value.categories.every((category) =>
      category &&
      typeof category.title === 'string' &&
      Number.isInteger(category.progress) &&
      typeof category.current === 'string' &&
      typeof category.next === 'string'
    )
  );
}

function renderCategories(roadmap) {
  const list = document.querySelector('#roadmap-categories');
  if (!list) return;
  list.replaceChildren();

  for (const category of roadmap.categories) {
    const progress = Math.min(100, Math.max(0, category.progress));
    const item = makeElement('li', 'roadmap-item');
    const figure = makeElement('div', 'progress-figure');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 76 76');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', `${category.title}: ${progress}% tamamlandı`);

    const track = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    track.setAttribute('class', 'progress-track');
    track.setAttribute('cx', '38');
    track.setAttribute('cy', '38');
    track.setAttribute('r', '31');

    const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    ring.setAttribute('class', 'progress-ring');
    ring.setAttribute('cx', '38');
    ring.setAttribute('cy', '38');
    ring.setAttribute('r', '31');
    ring.setAttribute('stroke-dasharray', '194.78');
    ring.setAttribute('stroke-dashoffset', String(194.78 * (1 - progress / 100)));

    const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    label.setAttribute('class', 'progress-number');
    label.setAttribute('x', '38');
    label.setAttribute('y', '42');
    label.setAttribute('text-anchor', 'middle');
    label.textContent = `${progress}%`;

    svg.append(track, ring, label);
    figure.append(svg);
    item.append(figure, makeElement('h3', 'roadmap-item-title', category.title));

    const details = makeElement('dl', 'roadmap-details');
    details.append(
      makeElement('dt', '', 'Şu an'),
      makeElement('dd', '', category.current),
      makeElement('dt', '', 'Sonra'),
      makeElement('dd', '', category.next)
    );
    item.append(details);
    list.append(item);
  }

  document.querySelectorAll('[data-launch-date]').forEach((element) => {
    element.textContent = roadmap.launchDate;
  });
}

async function loadPublicRoadmap() {
  try {
    const response = await fetch('/api/roadmap', { cache: 'no-store' });
    const contentType = response.headers.get('content-type') || '';
    if (!response.ok || !contentType.includes('application/json')) return;
    const value = await response.json();
    if (isRoadmap(value)) renderCategories(value);
  } catch {
    // The public page keeps its safe, non-secret local defaults when the API is unavailable.
  }
}

function renderPublicSite() {
  document.title = 'ModAI — Minecraft modpack’ini tarif et.';
  app.innerHTML = `
    <header class="site-header">
      <a class="wordmark" href="#top" aria-label="ModAI ana sayfa">mod<span>ai</span></a>
      <nav aria-label="Ana gezinme">
        <a href="#durum">Durum</a>
        <a href="#roadmap">Yol haritası</a>
      </nav>
      <button class="theme-toggle" type="button" aria-label="Koyu temaya geç" title="Temayı değiştir">◐</button>
    </header>

    <main id="top">
      <section class="intro" aria-labelledby="intro-title">
        <p class="kicker">ÜCRETSİZ MINECRAFT MODPACK ARACI</p>
        <h1 id="intro-title">Modpack’ini tarif et. ModAI gerisini kolaylaştırsın.</h1>
        <p class="intro-copy">Minecraft modpack’lerini tarif ederek hazırlamana yardımcı olan ücretsiz Windows aracı. İlk yayın hedefi Şubat 2027.</p>
        <a class="text-link" href="#durum">Mevcut desteği gör <span aria-hidden="true">↓</span></a>
      </section>

      <section class="content-section" id="durum" aria-labelledby="status-title">
        <p class="section-label">01 / MEVCUT DESTEK</p>
        <h2 id="status-title">Şu an desteklenenler</h2>
        <dl class="status-list">
          <div class="status-row"><dt>İşletim sistemi</dt><dd>Windows</dd></div>
          <div class="status-row"><dt>Minecraft</dt><dd>1.12.2 ve sonrası</dd></div>
          <div class="status-row"><dt>Mod yükleyiciler</dt><dd>Forge, Fabric, NeoForge</dd></div>
          <div class="status-row"><dt>Hedef yayın</dt><dd data-launch-date>Şubat 2027</dd></div>
        </dl>
        <p class="small-note">CurseForge içeriği için API erişimi gerekir. Anahtar akışını resmi geliştirici süreciyle doğrulayın; anahtarı açık kaynak koduna eklemeyin.</p>
      </section>

      <section class="content-section roadmap-section" id="roadmap" aria-labelledby="roadmap-title">
        <p class="section-label">02 / GELİŞİM DURUMU</p>
        <h2 id="roadmap-title">Yol haritası</h2>
        <p class="section-copy">Kategorilerdeki yüzdeler, mevcut durum ve sonraki adımlar ModAI yönetim panelinden güncellenir.</p>
        <ol class="roadmap-grid" id="roadmap-categories" aria-label="Geliştirme kategorileri"></ol>
        <p class="roadmap-footnote">Tarihler hedef niteliğindedir. Yayın öncesi uyumluluk ve kurulum testleri tamamlanmalıdır.</p>
      </section>
    </main>

    <footer class="site-footer">
      <span>modai</span>
      <span>Windows · <span data-launch-date>Şubat 2027</span> hedefi</span>
      <a class="admin-link" href="/admin">Yönetici</a>
    </footer>
  `;
  setTheme();
  addThemeToggle();
  renderCategories(defaultRoadmap);
  loadPublicRoadmap();
}

function addLabel(labelText, control) {
  const label = makeElement('label', 'admin-field');
  label.append(makeElement('span', 'admin-field-label', labelText), control);
  return label;
}

function createCategoryRow(category, list) {
  const row = makeElement('li', 'admin-category-row');
  row.dataset.id = category.id;
  const heading = makeElement('div', 'admin-category-heading');
  heading.append(makeElement('span', 'admin-row-number', 'Kategori'));
  const titleInput = document.createElement('input');
  titleInput.type = 'text';
  titleInput.maxLength = 80;
  titleInput.required = true;
  titleInput.value = category.title;
  heading.append(addLabel('Adı', titleInput));

  const progressBox = makeElement('label', 'admin-field');
  const progressLabel = makeElement('span', 'admin-field-label');
  const progressValue = makeElement('output', 'admin-progress-value', `${category.progress}%`);
  progressLabel.append(makeElement('span', '', 'Tamamlanma'), progressValue);
  const progressInput = document.createElement('input');
  progressInput.type = 'range';
  progressInput.min = '0';
  progressInput.max = '100';
  progressInput.step = '1';
  progressInput.value = String(category.progress);
  progressInput.setAttribute('aria-label', `${category.title} tamamlanma yüzdesi`);
  progressInput.addEventListener('input', () => {
    progressValue.textContent = `${progressInput.value}%`;
  });
  progressBox.append(progressLabel, progressInput);

  const currentInput = document.createElement('textarea');
  currentInput.rows = 3;
  currentInput.maxLength = 600;
  currentInput.value = category.current;
  const nextInput = document.createElement('textarea');
  nextInput.rows = 3;
  nextInput.maxLength = 600;
  nextInput.value = category.next;

  const details = makeElement('div', 'admin-category-details');
  details.append(
    addLabel('Şu an', currentInput),
    addLabel('Sonra', nextInput),
    progressBox
  );

  const actions = makeElement('div', 'admin-row-actions');
  const moveUp = makeElement('button', 'button button-quiet', 'Yukarı');
  moveUp.type = 'button';
  moveUp.addEventListener('click', () => {
    const rows = Array.from(list.children);
    const index = rows.indexOf(row);
    if (index > 0) list.insertBefore(row, rows[index - 1]);
  });
  const moveDown = makeElement('button', 'button button-quiet', 'Aşağı');
  moveDown.type = 'button';
  moveDown.addEventListener('click', () => {
    const rows = Array.from(list.children);
    const index = rows.indexOf(row);
    if (index >= 0 && index < rows.length - 1) list.insertBefore(rows[index + 1], row);
  });
  const remove = makeElement('button', 'button button-quiet button-danger', 'Sil');
  remove.type = 'button';
  remove.addEventListener('click', () => row.remove());
  actions.append(moveUp, moveDown, remove);

  row.append(heading, details, actions);
  return row;
}

function readAdminForm(list, launchDateInput) {
  return {
    launchDate: launchDateInput.value.trim(),
    categories: Array.from(list.children).map((row) => {
      const fields = row.querySelectorAll('.admin-field');
      const title = fields[0].querySelector('input').value.trim();
      const current = fields[1].querySelector('textarea').value.trim();
      const next = fields[2].querySelector('textarea').value.trim();
      const progress = Number(fields[3].querySelector('input').value);
      return { id: row.dataset.id, title, progress, current, next };
    })
  };
}

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    cache: 'no-store',
    credentials: 'same-origin',
    ...options
  });
  const contentType = response.headers.get('content-type') || '';
  let data = null;
  if (contentType.includes('application/json')) {
    try {
      data = await response.json();
    } catch {
      data = null;
    }
  }
  return { response, data };
}

function showAdminMessage(status, text, isError = false) {
  status.textContent = text;
  status.classList.toggle('is-error', isError);
}

function renderAdminLogin(message = '') {
  document.title = 'Yönetici girişi — ModAI';
  setNoIndex();
  app.innerHTML = `
    <main class="admin-shell admin-login-shell">
      <header class="admin-header">
        <a class="wordmark" href="/" aria-label="ModAI ana sayfa">mod<span>ai</span></a>
        <a class="admin-back-link" href="/">Ana sayfa</a>
      </header>
      <section class="admin-login" aria-labelledby="admin-title">
        <p class="section-label">YÖNETİCİ</p>
        <h1 id="admin-title">Giriş</h1>
        <form id="admin-login-form" autocomplete="on">
          <label class="admin-field" for="admin-password">
            <span class="admin-field-label">Parola</span>
            <input id="admin-password" name="password" type="password" autocomplete="current-password" required maxlength="512" autofocus />
          </label>
          <button class="button button-primary" type="submit">Giriş yap</button>
        </form>
        <p class="admin-message" id="admin-login-message" role="status" aria-live="polite"></p>
      </section>
    </main>
  `;
  const form = document.querySelector('#admin-login-form');
  const input = document.querySelector('#admin-password');
  const status = document.querySelector('#admin-login-message');
  if (message) showAdminMessage(status, message, true);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = true;
    showAdminMessage(status, 'Kontrol ediliyor…');
    try {
      const { response } = await requestJson('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: input.value })
      });
      if (response.status === 401 || response.status === 429) {
        window.location.replace('/');
        return;
      }
      if (!response.ok) {
        showAdminMessage(status, 'Yönetim bağlantısı hazır değil. Vercel ve Supabase ayarlarını kontrol et.', true);
        submit.disabled = false;
        return;
      }
      await renderAdminEditor();
    } catch {
      showAdminMessage(status, 'Yönetim bağlantısı hazır değil. Vercel ve Supabase ayarlarını kontrol et.', true);
      submit.disabled = false;
    }
  });
}

async function renderAdminEditor() {
  document.title = 'Yol haritasını düzenle — ModAI';
  const { response, data } = await requestJson('/api/roadmap');
  if (response.status === 401) {
    renderAdminLogin();
    return;
  }
  const roadmap = data && isRoadmap(data) ? data : defaultRoadmap;

  app.innerHTML = `
    <main class="admin-shell">
      <header class="admin-header">
        <a class="wordmark" href="/" aria-label="ModAI ana sayfa">mod<span>ai</span></a>
        <button class="button button-quiet" type="button" id="admin-logout">Çıkış</button>
      </header>
      <section class="admin-editor" aria-labelledby="admin-title">
        <p class="section-label">YÖNETİCİ / İÇERİK</p>
        <h1 id="admin-title">Yol haritası</h1>
        <p class="admin-description">Burada kaydettiğin değişiklikler ana sayfada ziyaretçilere görünür.</p>
        <form id="roadmap-form">
          <label class="admin-field admin-launch-field" for="launch-date">
            <span class="admin-field-label">Hedef yayın</span>
            <input id="launch-date" type="text" maxlength="80" required value="" />
          </label>
          <ol class="admin-category-list" id="admin-categories"></ol>
          <div class="admin-form-actions">
            <button class="button button-quiet" type="button" id="add-category">Kategori ekle</button>
            <button class="button button-primary" type="submit">Değişiklikleri kaydet</button>
          </div>
          <p class="admin-message" id="admin-save-message" role="status" aria-live="polite"></p>
        </form>
      </section>
    </main>
  `;

  const list = document.querySelector('#admin-categories');
  const launchDateInput = document.querySelector('#launch-date');
  const status = document.querySelector('#admin-save-message');
  launchDateInput.value = roadmap.launchDate;
  roadmap.categories.forEach((category) => list.append(createCategoryRow(category, list)));

  document.querySelector('#add-category').addEventListener('click', () => {
    if (list.children.length >= 12) {
      showAdminMessage(status, 'En fazla 12 kategori ekleyebilirsin.', true);
      return;
    }
    const id = `cat-${globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2)}`;
    list.append(createCategoryRow({ id, title: 'Yeni kategori', progress: 0, current: '', next: '' }, list));
    showAdminMessage(status, 'Yeni kategoriyi düzenle ve kaydet.');
  });

  document.querySelector('#admin-logout').addEventListener('click', async () => {
    try {
      await requestJson('/api/admin/logout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{}'
      });
    } finally {
      window.location.replace('/');
    }
  });

  document.querySelector('#roadmap-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    if (list.children.length < 1) {
      showAdminMessage(status, 'En az bir kategori bırakmalısın.', true);
      return;
    }
    const submit = event.currentTarget.querySelector('button[type="submit"]');
    submit.disabled = true;
    showAdminMessage(status, 'Kaydediliyor…');
    try {
      const { response: saveResponse, data: saveData } = await requestJson('/api/roadmap', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(readAdminForm(list, launchDateInput))
      });
      if (saveResponse.status === 401) {
        renderAdminLogin('Oturum süresi doldu.');
        return;
      }
      if (!saveResponse.ok || !saveData?.ok) {
        showAdminMessage(status, 'Kaydetme başarısız. Alanları kontrol et ve tekrar dene.', true);
        return;
      }
      showAdminMessage(status, 'Kaydedildi. Ana sayfadaki durum güncellendi.');
    } catch {
      showAdminMessage(status, 'Sunucuya ulaşılamadı. Daha sonra tekrar dene.', true);
    } finally {
      submit.disabled = false;
    }
  });
}

async function renderAdminRoute() {
  setNoIndex();
  renderAdminLogin();
  try {
    const { response, data } = await requestJson('/api/admin/session');
    if (response.ok && data?.ok) {
      await renderAdminEditor();
    } else if (response.status === 401) {
      renderAdminLogin();
    } else {
      renderAdminLogin('Yönetim bağlantısı hazır değil. Vercel ve Supabase ayarlarını kontrol et.');
    }
  } catch {
    renderAdminLogin('Yönetim bağlantısı hazır değil. Vercel ve Supabase ayarlarını kontrol et.');
  }
}

if (isAdminRoute) {
  renderAdminRoute();
} else {
  renderPublicSite();
}
