// Капачки за бъдеще — shared JS: nav + footer + shared behavior

const NAV_LINKS = [
  { href: 'index.html', label: 'Начало' },
  { href: 'inicziativa.html', label: 'Инициатива' },
  { href: 'pomogni.html', label: 'Как да помогна' },
  { href: 'bolnici.html', label: 'Болници' },
  { href: 'galeriya.html', label: 'Галерия' },
  { href: 'novini.html', label: 'Новини' },
  { href: 'vaprosi.html', label: 'Въпроси' },
  { href: 'darenia.html', label: 'Дарения' },
  { href: 'kontakti.html', label: 'Контакти' },
];

function renderNav() {
  const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const links = NAV_LINKS.map(n =>
    `<a href="${n.href}" class="${current === n.href.toLowerCase() ? 'active' : ''}">${n.label}</a>`
  ).join('');
  const mobileLinks = NAV_LINKS.map(n =>
    `<a href="${n.href}" class="${current === n.href.toLowerCase() ? 'active' : ''}">${n.label}</a>`
  ).join('');
  document.body.insertAdjacentHTML('afterbegin', `
    <header class="nav" id="nav">
      <div class="container nav-inner">
        <a href="index.html" class="logo">
          <img src="assets/heart.png" alt="Капачки за бъдеще" class="logo-img" />
          <div class="logo-text"><b>Капачки</b><span>за бъдеще</span></div>
        </a>
        <nav class="nav-links">${links}</nav>
        <div class="nav-actions">
          <button class="icon-btn" onclick="toggleDark()" aria-label="Тема">
            <svg id="ico-theme" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          </button>
          <button class="icon-btn mobile-btn" onclick="toggleMenu()" aria-label="Меню">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="18" height="18"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
        </div>
      </div>
      <div class="mobile-menu" id="mobile-menu"><div class="container">${mobileLinks}</div></div>
    </header>
  `);

  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
}

function renderFooter() {
  const menuLinks = NAV_LINKS.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('');
  document.body.insertAdjacentHTML('beforeend', `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div style="grid-column: span 2;">
            <a href="index.html" class="logo">
              <img src="assets/heart.png" alt="Капачки за бъдеще" class="logo-img" />
              <div class="logo-text"><b>Капачки за бъдеще</b><span>заедно за българските болници</span></div>
            </a>
            <p class="muted" style="margin-top:1.25rem;font-size:.9rem;max-width:400px;">
              Инициатива, която превръща пластмасовите капачки в надежда за хиляди пациенти.
              Присъедини се към нас — всяка капачка има значение.
            </p>
            <div class="socials">
              <a href="https://www.instagram.com/kapachki.future/" target="_blank" rel="noopener" aria-label="Instagram @kapachki.future"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
              <a href="https://www.tiktok.com/@kapachki.future" target="_blank" rel="noopener" aria-label="TikTok @kapachki.future"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.6 6.3a4.85 4.85 0 0 1-3-1.1 4.85 4.85 0 0 1-1.75-3.2H11.5v13.05a2.85 2.85 0 1 1-2-2.72V8.9a6.2 6.2 0 1 0 5.35 6.13V9.6a7.9 7.9 0 0 0 4.75 1.6z"/></svg></a>
            </div>
          </div>
          <div>
            <h4>Меню</h4>
            <ul>${menuLinks}</ul>
          </div>
          <div>
            <h4>Контакти</h4>
            <ul>
              <li>гр. Враца, ППМГ „Академик Иван Ценов"</li>
              <li><a href="tel:+359885421565">0885 421 565</a></li>
              <li><a href="mailto:kapachkizabudeshte_vratsa@abv.bg">kapachkizabudeshte_vratsa@abv.bg</a></li>
              <li>Пон–Пет 09:00–18:00</li>
            </ul>
          </div>
        </div>
        <div class="copy">
          <div>© <span id="year"></span> Капачки за бъдеще. Всички права запазени.</div>
          <div>Създадено с грижа за хората и природата.</div>
        </div>
      </div>
    </footer>
    <div class="toast" id="toast"></div>
  `);
  document.getElementById('year').textContent = new Date().getFullYear();
}

function toggleDark() {
  document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
}
function toggleMenu() { document.getElementById('mobile-menu').classList.toggle('open'); }

function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

function initCounters() {
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const end = +el.dataset.count;
      const suf = el.dataset.suffix || '';
      const start = performance.now();
      const dur = 1800;
      const tick = (t) => {
        const p = Math.min((t - start) / dur, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString('bg-BG') + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      cio.unobserve(el);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

// Init theme early
(function () {
  const stored = localStorage.getItem('theme');
  if (stored === 'dark' || (!stored && matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderFooter();
  initReveal();
  initCounters();
});
