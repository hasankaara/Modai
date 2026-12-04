import './styles.css';

const app = document.querySelector('#app');

app.innerHTML = `
  <header class="site-header">
    <a class="wordmark" href="#top" aria-label="ModAI ana sayfa">mod<span>ai</span></a>
    <nav aria-label="Ana gezinme">
      <a href="#urun">Ürün fikri</a>
      <a href="#durum">Geliştirme</a>
    </nav>
    <button class="theme-toggle" type="button" aria-label="Koyu temaya geç" title="Temayı değiştir">◐</button>
  </header>

  <main id="top">
    <section class="intro" aria-labelledby="intro-title">
      <p class="kicker">ÜCRETSİZ MINECRAFT MODPACK ARACI</p>
      <h1 id="intro-title">Minecraft modpack’ini tarif et.</h1>
      <p class="intro-copy">ModAI, modpack’ini yazarak tarif etmene dayanan bir araç olacak. Proje şu an planlama aşamasında; indirilebilir bir sürüm henüz yok.</p>
      <a class="text-link" href="#durum">Geliştirme durumuna bak <span aria-hidden="true">↓</span></a>
    </section>

    <section class="content-section" id="durum" aria-labelledby="status-title">
      <p class="section-label">01 / GELİŞTİRME</p>
      <h2 id="status-title">Şu an</h2>
      <p class="section-copy">Ürün fikri ve kapsamı üzerinde çalışıyorum.</p>
      <dl class="status-list">
        <div class="status-row"><dt>Aşama</dt><dd>Keşif ve planlama <span class="state">ŞİMDİ</span></dd></div>
        <div class="status-row"><dt>Sonraki adım</dt><dd>İlk prototip <span class="state">PLANLANIYOR</span></dd></div>
        <div class="status-row"><dt>Hedef yayın</dt><dd>Şubat 2027 <span class="state">HEDEF</span></dd></div>
      </dl>
    </section>

    <section class="content-section product-note" id="urun" aria-labelledby="product-title">
      <p class="section-label">02 / ÜRÜN FİKRİ</p>
      <h2 id="product-title">Ücretsiz bir alternatif.</h2>
      <p class="section-copy">ModAI’yi, Minecraft oyuncularının istedikleri modpack’i daha kolay hazırlayabilmesi için geliştiriyorum.</p>
    </section>
  </main>

  <footer class="site-footer">
    <span>modai</span>
    <span>Şubat 2027 hedefi</span>
  </footer>
`;

const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('modai-theme');
if (savedTheme === 'dark' || savedTheme === 'light') root.dataset.theme = savedTheme;

function updateThemeLabel() {
  themeButton.setAttribute(
    'aria-label',
    root.dataset.theme === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'
  );
}
updateThemeLabel();
themeButton.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('modai-theme', next);
  updateThemeLabel();
});
