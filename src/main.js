import './styles.css';

const app = document.querySelector('#app');
app.innerHTML = `
  <header class="topbar"><div class="wrap nav">
    <a class="brand" href="#top" aria-label="ModAI ana sayfa"><span class="brand-mark">M</span><span>Mod<em>AI</em></span></a>
    <nav class="nav-links" id="nav-links" aria-label="Ana gezinme">
      <a href="#nasil-calisir">Nasıl çalışır?</a><a href="#durum">Geliştirme durumu</a><a href="#plan">Yol haritası</a>
    </nav>
    <div class="nav-end"><a class="pill-link mono" href="#durum">Şubat 2027’de geliyor ↗</a><button class="theme-toggle" type="button" aria-label="Açık/koyu temayı değiştir" title="Temayı değiştir"><span aria-hidden="true">◐</span></button><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Menüyü aç">☰</button></div>
  </div></header>
  <main id="top">
    <section class="wrap hero" aria-labelledby="hero-title">
      <div class="hero-copy"><span class="eyebrow">Minecraft modpack’leri, yeniden düşünüldü</span>
        <h1 id="hero-title">Modpack’in.<br><span>Senin tarifin.</span></h1>
        <p class="hero-sub">İstediğin Minecraft deneyimini anlat. <strong>ModAI</strong> doğru modları bulmana ve birlikte çalıştıklarından emin olmana yardım etsin. Üstelik ücretsiz.</p>
        <div class="actions"><a class="btn btn-primary" href="#durum">Geliştirme durumuna bak <span class="btn-arrow">↗</span></a><a class="btn btn-secondary" href="#nasil-calisir">Nasıl çalışacak?</a></div>
        <p class="hero-note">Ücretsiz alternatif · Hedef yayın: Şubat 2027</p>
      </div>
      <div class="prompt-card" aria-label="ModAI modpack oluşturma örneği">
        <div class="window-bar"><span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>yeni-modpack.modai</span><span>● taslak</span></div>
        <div class="terminal-content">
          <div class="terminal-command"><b>›</b><span>modpack isteğini yaz</span></div>
          <div class="typed">“Keşif odaklı, hafif teknoloji ve yeni biyomlar.<br>Arkadaşlarımla rahatça oynayalım.”</div>
          <div class="terminal-response"><div><span class="check">✓</span> İsteğin anlaşıldı</div><div><span class="check">✓</span> Mod uyumluluğu düşünülüyor</div><div><span class="check">✓</span> Sana özel bir paket taslağı</div>
            <div class="mini-pack"><div class="pack-title"><span>Gezginin Dünyası</span><span class="pack-tag">MODPACK TASLAĞI</span></div><div class="pack-info">Keşif · Biyomlar · Hafif teknoloji</div></div>
          </div>
        </div>
      </div>
    </section>
    <div class="wrap trust-strip" aria-label="ModAI temel ilkeleri"><span class="trust-item"><b>01</b> Ücretsiz kullanım</span><span class="trust-sep">/</span><span class="trust-item"><b>02</b> Doğal dille tarif et</span><span class="trust-sep">/</span><span class="trust-item"><b>03</b> Modpack’ini kendin yönet</span></div>
    <section class="wrap section" id="durum" aria-labelledby="status-title">
      <div class="section-heading"><div><span class="eyebrow">Şeffaf geliştirme</span><h2 id="status-title">Şu an neredeyiz?</h2></div><p>ModAI henüz geliştirme aşamasında. Burada ilerlemeyi olduğu gibi paylaşacağız—abartılı sayaçlar, boş vaatler yok.</p></div>
      <div class="status-layout">
        <article class="status-card"><div class="status-top"><span class="status-pill"><i></i> ERKEN GELİŞTİRME</span><span class="status-code">STATUS / 001</span></div><h3>Temelleri atıyoruz.</h3><p>Ürün fikrini, temel akışları ve modpack oluşturma deneyimini şekillendiriyoruz. Şu an indirilebilir bir uygulama yok.</p><div class="progress-area"><div class="progress-meta"><span>Yol haritasındaki aşama</span><strong>01 / 04</strong></div><div class="progress-track" role="progressbar" aria-label="Yol haritasında ilk aşama: keşif ve planlama" aria-valuemin="1" aria-valuemax="4" aria-valuenow="1"><div class="progress-fill"></div></div><div class="progress-caption">01 KEŞİF VE PLANLAMA · DURUM GELİŞTİKÇE GÜNCELLENECEK</div></div></article>
        <article class="roadmap" id="plan" aria-label="Geliştirme yol haritası">
          <div class="roadmap-row active"><span class="roadmap-no">01</span><div><div class="roadmap-title">Ürün keşfi</div><div class="roadmap-desc">Kapsamı ve temel deneyimi belirleme</div></div><span class="roadmap-state">ŞİMDİ · DEVAM EDİYOR</span></div>
          <div class="roadmap-row"><span class="roadmap-no">02</span><div><div class="roadmap-title">İlk prototip</div><div class="roadmap-desc">Modpack oluşturma akışını deneme</div></div><span class="roadmap-state">SIRADAKİ</span></div>
          <div class="roadmap-row"><span class="roadmap-no">03</span><div><div class="roadmap-title">Kapalı test</div><div class="roadmap-desc">Uyumluluk ve kullanıcı geri bildirimi</div></div><span class="roadmap-state">PLANLANIYOR</span></div>
          <div class="roadmap-row"><span class="roadmap-no">04</span><div><div class="roadmap-title">İlk yayın</div><div class="roadmap-desc">Ücretsiz ModAI deneyimi</div></div><span class="roadmap-state">ŞUBAT 2027 HEDEFİ</span></div>
        </article>
      </div>
    </section>
    <section class="wrap section features" id="nasil-calisir" aria-labelledby="how-title">
      <div class="section-heading"><div><span class="eyebrow">Fikir basit</span><h2 id="how-title">Sen hayal et.<br>ModAI yol göstersin.</h2></div><p>Modpack kurmak; modlar arasında kaybolmak, uyumluluk kovalamak demek olmasın.</p></div>
      <div class="feature-grid">
        <article class="feature"><span class="feature-icon" aria-hidden="true">⌘</span><h3>Ne istediğini anlat</h3><p>Oyun tarzını ve aklındaki dünyayı günlük dilde tarif et. Mod listelerinin arasında saatler harcama.</p></article>
        <article class="feature"><span class="feature-icon" aria-hidden="true">⤳</span><h3>Uyumluluk düşünülerek</h3><p>ModAI, seçilecek içeriklerin bir arada çalışmasına yardımcı olacak. Ayrıntılar geliştirme sürecinde şekillenecek.</p></article>
        <article class="feature"><span class="feature-icon" aria-hidden="true">＋</span><h3>Kendi paketin, ücretsiz</h3><p>Modpack fikrini kendi zevkine göre düzenle. ModAI, herkes için ücretsiz bir seçenek olmayı hedefliyor.</p></article>
      </div>
      <div class="sources"><span>Mod keşif kaynakları — ürün planında</span><div class="source-tags"><span>Modrinth</span><span>CurseForge</span></div></div>
    </section>
    <section class="wrap launch"><div class="launch-box"><div class="launch-copy"><span class="eyebrow">Takvimdeki hedef</span><h2>Modpack’ini anlatmaya hazırlan.</h2><p>Geliştirme günlüğünü izleyin; ModAI yayınlandığında ilk deneyenlerden olun.</p></div><div class="launch-date">HEDEF YAYIN<strong>ŞUBAT 2027</strong></div></div></section>
  </main>
  <footer class="footer"><div class="wrap footer-inner"><a class="footer-brand" href="#top"><span class="brand-mark">M</span> ModAI</a><span>Topluluk için, oyuncular düşünülerek. Ücretsiz alternatif olarak geliştiriliyor.</span><div class="footer-right"><a href="#durum">Durum</a><a href="#plan">Yol haritası</a><span>© 2026 ModAI</span></div></div></footer>
`;

const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('modai-theme');
if (savedTheme === 'dark' || savedTheme === 'light') root.dataset.theme = savedTheme;
themeButton.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('modai-theme', next);
});
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Menüyü aç');
}));
