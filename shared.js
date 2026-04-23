/* shared.js — 所有頁面共用 */

const TICKER_ITEMS = [
  {case:'達觀41', unit:'2號6房3廳', status:'ok', statusText:'▲ 可購買', price:'4,888萬'},
  {case:'梧址境2', unit:'8號3房', status:'sold', statusText:'✕ 已售出', price:''},
  {case:'捷築鮮登6', unit:'5號2房', status:'ok', statusText:'▲ 可購買', price:'698萬'},
  {case:'達觀39', unit:'11號透天', status:'res', statusText:'◎ 預約中', price:'1,580萬'},
  {case:'梧址境2', unit:'12號4房', status:'res', statusText:'◎ 預約中', price:''},
  {case:'達觀41', unit:'7號4房', status:'ok', statusText:'▲ 可購買', price:'2,280萬'},
  {case:'捷築鮮登6', unit:'3號2房', status:'sold', statusText:'✕ 已售出', price:''},
];

const NAV_LINKS = [
  {href:'cases.html', label:'建案總覽'},
  {href:'inventory.html', label:'即時銷控'},
  {href:'news.html', label:'市場快訊'},
  {href:'tools.html', label:'工具箱'},
  {href:'agency.html', label:'代銷合作'},
];

function renderNav(activePage) {
  const current = activePage || '';
  return `
  <nav>
    <a href="index.html" class="logo">
      <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
        <rect x="1" y="1" width="36" height="36" rx="6" stroke="#00c8ff" stroke-width="1"/>
        <path d="M8 28 L19 10 L30 28" stroke="#00c8ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M12 28 L19 16 L26 28" fill="#00c8ff" opacity="0.3"/>
        <line x1="6" y1="28" x2="32" y2="28" stroke="#00c8ff" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
      <div>
        <div class="logo-name">JULE 居雷</div>
        <div class="logo-sub">房產即時情報平台</div>
      </div>
    </a>
    <ul class="nav-links">
      ${NAV_LINKS.map(l => `<li><a href="${l.href}" class="${l.href===current?'active':''}">${l.label}</a></li>`).join('')}
      <li><a href="login.html" class="btn-nav ${current==='login.html'?'active':''}">登入</a></li>
    </ul>
  </nav>`;
}

function renderLiveBanner() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];
  const html = doubled.map(t => `
    <span class="tick-item">
      <span class="tick-case">${t.case}</span>
      <span class="tick-sep">·</span>
      ${t.unit}
      <span class="tick-${t.status}">${t.statusText}</span>
      ${t.price ? `<span class="tick-sep">/</span>${t.price}` : ''}
    </span>`).join('');
  return `
  <div class="live-banner">
    <div class="live-tag"><div class="live-blink"></div>LIVE</div>
    <div class="ticker-wrap"><div class="ticker-inner">${html}</div></div>
  </div>`;
}

function renderFooter() {
  return `
  <footer>
    <div class="footer-top">
      <div>
        <a href="index.html" class="logo">
          <svg width="32" height="32" viewBox="0 0 38 38" fill="none">
            <rect x="1" y="1" width="36" height="36" rx="6" stroke="#00c8ff" stroke-width="1"/>
            <path d="M8 28 L19 10 L30 28" stroke="#00c8ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12 28 L19 16 L26 28" fill="#00c8ff" opacity="0.3"/>
            <line x1="6" y1="28" x2="32" y2="28" stroke="#00c8ff" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <div><div class="logo-name">JULE 居雷</div><div class="logo-sub">房產即時情報平台</div></div>
        </a>
        <p class="footer-desc">台灣首創銷控可視化數位代銷平台，<br>讓每一筆房產交易都公開透明。<br><br>台南市永康區忠孝一路161號<br>06-3127767 · 週一至週五 10:00–18:00</p>
      </div>
      <div>
        <div class="footer-col-title">快速導覽</div>
        <ul>
          <li><a href="cases.html">建案總覽</a></li>
          <li><a href="inventory.html">即時銷控</a></li>
          <li><a href="news.html">市場快訊</a></li>
          <li><a href="tools.html">工具箱</a></li>
        </ul>
      </div>
      <div>
        <div class="footer-col-title">服務</div>
        <ul>
          <li><a href="agency.html">代銷合作申請</a></li>
          <li><a href="#">關於我們</a></li>
          <li><a href="#">隱私政策</a></li>
          <li><a href="#">聯絡我們</a></li>
        </ul>
      </div>
      <div>
        <div class="footer-col-title">聯絡</div>
        <ul>
          <li><a href="#">info@jule.com.tw</a></li>
          <li><a href="#">06-3127767</a></li>
          <li><a href="#">Facebook</a></li>
          <li><a href="#">LINE 官方帳號</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 居雷 JULE 房產即時情報平台 · 版權所有</span>
      <span>隱私政策 ｜ 本平台資訊以現場實際狀況為準</span>
    </div>
  </footer>`;
}

function renderCursor() {
  return `<div id="cursor"></div><div id="cursor-ring"></div>`;
}

function initShared(activePage) {
  // inject
  document.getElementById('nav-slot').innerHTML = renderNav(activePage);
  document.getElementById('banner-slot').innerHTML = renderLiveBanner();
  document.getElementById('footer-slot').innerHTML = renderFooter();
  document.getElementById('cursor-slot').innerHTML = renderCursor();

  // cursor
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursor-ring');
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove', e=>{ mx=e.clientX; my=e.clientY; });
  (function loop(){
    cursor.style.left=mx+'px'; cursor.style.top=my+'px';
    rx+=(mx-rx)*.12; ry+=(my-ry)*.12;
    ring.style.left=rx+'px'; ring.style.top=ry+'px';
    requestAnimationFrame(loop);
  })();

  // reveal
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); obs.unobserve(e.target); }});
  },{threshold:.1});
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

  // count-up
  const cobs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        const el=e.target, target=parseInt(el.dataset.count);
        let cur=0; const inc=target/100;
        const t=setInterval(()=>{ cur+=inc; if(cur>=target){el.textContent=target;clearInterval(t);}else el.textContent=Math.floor(cur); },16);
        cobs.unobserve(el);
      }
    });
  },{threshold:.5});
  document.querySelectorAll('[data-count]').forEach(el=>cobs.observe(el));
}
