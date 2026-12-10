/* ==========================================
   Al Umer Doors - main.js
   Loads after doors.js on every page
   ========================================== */

// ---------- Shop details (edit here only) ----------
const SHOP = {
    name: 'Al Umer Doors',
    phone: '923026068366',
    email: 'saifkhuram1234@gmail.com',
    tiktok: 'https://www.tiktok.com/@umerdoors',
    map: 'https://maps.app.goo.gl/UaWmRN7YEMbZ9yui7?g_st=iw',
    address: 'Near Al Falah Bank, Sargodha Road Colony, Adda Bhalwal',
    developer: 'https://wa.me/923049622076?text=' + encodeURIComponent('I want premium / modern website like Al Umer Doors')
};

const wa = (msg) => 'https://wa.me/' + SHOP.phone + '?text=' + encodeURIComponent(msg);
const $ = (id) => document.getElementById(id);

// ---------- Header, footer, floating WhatsApp ----------
function buildLayout() {
    const pages = [['index.html', 'Home'], ['doors.html', 'Doors'], ['portfolio.html', 'Portfolio'], ['feedback.html', 'Feedback'], ['disclaimer.html', 'Disclaimer']];
    const here = location.pathname.split('/').pop() || 'index.html';
    const links = pages.map(([u, t]) => `<a href="${u}" class="${u === here ? 'on' : ''}">${t}</a>`).join('');

    $('site-header').innerHTML = `
        <header class="header">
            <a href="index.html" class="brand"><img src="logo.png" alt="Al Umer Doors logo"><span>Al Umer Doors</span></a>
            <button class="menu-btn" id="menuBtn" aria-label="Open menu"><i class="fa-solid fa-bars"></i></button>
            <nav id="nav">${links}</nav>
        </header>`;

    $('site-footer').innerHTML = `
        <footer>
            <div class="wrap">
                <h3>Al Umer Doors</h3>
                <p>${SHOP.address}</p>
                <div class="icons">
                    <a href="${wa('Hello Al Umer Doors, I need information')}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
                    <a href="${SHOP.tiktok}" target="_blank" rel="noopener" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a>
                    <a href="${SHOP.map}" target="_blank" rel="noopener" aria-label="Google Maps"><i class="fa-solid fa-location-dot"></i></a>
                    <a href="mailto:${SHOP.email}" aria-label="Email"><i class="fa-solid fa-envelope"></i></a>
                </div>
                <a class="btn green" href="${SHOP.developer}" target="_blank" rel="noopener">Contact Developer</a>
                <p style="margin-top:16px;font-size:.85rem">&copy; 2026 Al Umer Doors, Bhalwal. All rights reserved.</p>
            </div>
        </footer>
        <a class="wa-float" href="${wa('Hello Al Umer Doors, I need information')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
        <div class="lightbox" id="lightbox"><img id="lbImg" alt="Door design preview"></div>`;

    $('menuBtn').onclick = () => $('nav').classList.toggle('open');
}

// ---------- Design card (used on Home and Doors page) ----------
function designCard(d) {
    return `
        <article class="card">
            <div class="img sq"><img src="${d.img}" alt="${d.name} door design - Al Umer Doors Bhalwal" loading="lazy"></div>
            <div class="body">
                <h3>${d.name}</h3>
                <a class="btn green" href="${wa('I want to buy ' + d.name)}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Order Now</a>
            </div>
        </article>`;
}

const reviewCard = ([name, city, text]) => `
    <div class="review reveal"><div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>${text}</p><b>${name}</b>, ${city}</div>`;

// ---------- Home page ----------
function initHome() {
    $('cats').innerHTML = CATEGORY_CARDS.map(([k, t, img]) => `
        <article class="card reveal">
            <div class="img"><img src="${img}" alt="${t} by Al Umer Doors" loading="lazy"></div>
            <div class="body"><h3>${t}</h3><a class="btn" href="doors.html?filter=${k}">View Designs</a></div>
        </article>`).join('');

    $('services').innerHTML = SERVICES.map(([t, d, img]) => `
        <article class="card reveal">
            <div class="img"><img src="${img}" alt="${t} in Bhalwal" loading="lazy"></div>
            <div class="body"><h3>${t}</h3><p>${d}</p><a class="btn green" href="${wa('I need ' + t + ' service')}" target="_blank" rel="noopener">Ask on WhatsApp</a></div>
        </article>`).join('');

    $('top').innerHTML = TOP_DESIGNS.map((n) => DESIGNS.find((d) => d.name === n)).filter(Boolean).map(designCard).join('');
    $('reviews').innerHTML = REVIEWS_HOME.map(reviewCard).join('');

    // stats counter
    document.querySelectorAll('[data-count]').forEach((el) => {
        const end = +el.dataset.count;
        let n = 0;
        const t = setInterval(() => {
            n += Math.ceil(end / 40);
            if (n >= end) { n = end; clearInterval(t); }
            el.textContent = n.toLocaleString() + (el.dataset.plus || '');
        }, 40);
    });
}

// ---------- Doors page (supports doors.html?filter=fiber) ----------
function initDoors() {
    let current = new URLSearchParams(location.search).get('filter') || 'all';
    if (!FILTERS.some((f) => f[0] === current)) current = 'all';

    const draw = () => {
        const list = DESIGNS.filter((d) => current === 'all' || d.cats.includes(current));
        $('grid').innerHTML = list.map(designCard).join('');
        $('count').textContent = list.length + ' designs';
        document.querySelectorAll('#filters button').forEach((b) => b.classList.toggle('on', b.dataset.f === current));
    };

    $('filters').innerHTML = FILTERS.map(([k, t]) => `<button data-f="${k}">${t}</button>`).join('');
    $('filters').onclick = (e) => {
        if (e.target.dataset.f) { current = e.target.dataset.f; draw(); }
    };
    draw();
}

// ---------- Portfolio page (p1.png ... p30.png) ----------
function initPortfolio() {
    const ratios = ['1/1', '4/5', '5/4', '3/4', '1/1'];
    $('grid').innerHTML = range(1, 30).map((i) => `
        <div class="card"><div class="img sq" style="aspect-ratio:${ratios[(i * 7) % ratios.length]}"><img src="p${i}.png" alt="Al Umer Doors work ${i}" loading="lazy"></div></div>`).join('');
}

// ---------- Feedback page ----------
function initFeedback() {
    $('reviews').innerHTML = REVIEWS_FEEDBACK.map(reviewCard).join('');
    $('fbForm').onsubmit = (e) => {
        e.preventDefault();
        const f = e.target;
        const msg = `Feedback for Al Umer Doors\nName: ${f.name.value}\nType: ${f.type.value}\nRating: ${f.rating.value}/5\nMessage: ${f.message.value}`;
        window.open(wa(msg), '_blank');
    };
}

// ---------- Start ----------
document.addEventListener('DOMContentLoaded', () => {
    buildLayout();
    const page = document.body.dataset.page;
    if (page === 'home') initHome();
    if (page === 'doors') initDoors();
    if (page === 'portfolio') initPortfolio();
    if (page === 'feedback') initFeedback();

    // click a design image: green outline + full view
    document.addEventListener('click', (e) => {
        const box = e.target.closest('.img.sq');
        if (box) {
            document.querySelectorAll('.card.active').forEach((c) => c.classList.remove('active'));
            box.closest('.card').classList.add('active');
            $('lbImg').src = box.querySelector('img').src;
            $('lightbox').classList.add('open');
        } else if (e.target.closest('#lightbox')) {
            $('lightbox').classList.remove('open');
        }
    });

    // scroll reveal
    const io = new IntersectionObserver((items) => items.forEach((i) => i.isIntersecting && i.target.classList.add('show')), { threshold: .15 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
});
