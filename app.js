/* ===========================================================
   ترافيل ميكرز — سكربت الموقع
   =========================================================== */

var WA_NUMBER = '201017112953';          // رقم الحجز (الافتراضي)
var WA_DEFAULT = 'أنا جاي من الموقع';
var WA_DISPLAY = '0101 711 2953';          // الرقم اللي بيتكتب في الفوتر

function waLink(number, text) {
  var n = number || WA_NUMBER;
  return 'https://wa.me/' + n + '?text=' + encodeURIComponent(text || WA_DEFAULT);
}

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/* ---------- تواريخ الرحلات ---------- */
function todayISO() {
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo' }).format(new Date());
  } catch (e) {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
}

function isPastTrip(t) {
  return !!(t && t.dateISO && String(t.dateISO) < todayISO());
}

function imgSrc(src) {
  var v = String(src || '');
  return /^(data:|https?:)/.test(v) || /\.(jpe?g|png|webp|gif|svg)(\?|#|$)/i.test(v);
}

var ICO = {
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>',
  img: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m4 17 5-5 4 4 3-3 4 4"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Zm4.5-5.9c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.5-.6c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.8.8-.9 1.9-.6 2.9.6 1.9 2.2 3.6 4.3 4.4 1.3.5 2.4.5 3.2-.1.4-.3.7-.8.7-1.2 0-.2 0-.4-.1-.5Z"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M16 14.5h2"/></svg>',
  gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 12h18M12 8v13"/><path d="M12 8S10.5 3.5 8 4.5 8 8 12 8Zm0 0s1.5-4.5 4-3.5S16 8 12 8Z"/></svg>',
  fire: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3s4.5 3.6 4.5 8a4.5 4.5 0 0 1-9 0c0-1.6.7-3 1.5-4 .2 1.4 1 2.2 1.7 2.5C11 7.9 12 5.6 12 3Z"/><path d="M12 21a6 6 0 0 0 6-6"/></svg>'
};

/* ---------- واتساب ---------- */
function wireWhatsApp() {
  var links = document.querySelectorAll('.js-wa');
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    a.setAttribute('href', waLink(a.getAttribute('data-wa-number'), a.getAttribute('data-wa-text')));
    if (!a.getAttribute('data-wa-number') && a.closest('.footer-contact')) {
      a.textContent = WA_DISPLAY;
    }
    if (!a.getAttribute('target')) {
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener');
    }
  }
}

/* ---------- قائمة الموبايل ---------- */
function wireNav() {
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (!burger || !nav) return;
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  var links = nav.querySelectorAll('a');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function () {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  }
}

function wireYear() {
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
}

/* ---------- بيانات الرحلات ---------- */
function loadTrips() {
  return fetch('trips.json', { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (data) { return (data && data.trips) || []; })
    .then(function (list) {
      return list.sort(function (a, b) {
        var pa = isPastTrip(a), pb = isPastTrip(b);
        if (pa !== pb) return pa ? 1 : -1;
        return String(a.dateISO || '').localeCompare(String(b.dateISO || ''));
      });
    })
    .catch(function () { return []; });
}

function tripImg(t) {
  if (!t.image) return '';
  var map = window.TRIP_IMAGES || {};
  return map[t.image] || t.image;
}

function tripBooking(t) {
  var b = t.booking || {};
  return {
    phone: b.phone || '01017112953',
    whatsapp: b.whatsapp || WA_NUMBER,
    scarcity: b.scarcity || '',
    payment: b.payment || null
  };
}

/* ---------- كارت رحلة ---------- */
function tripCard(t) {
  var isPh = !!t.placeholder;
  var isPast = isPastTrip(t);
  var src = tripImg(t);
  var hasImg = imgSrc(src);
  var media = hasImg
    ? '<img src="' + src + '" alt="' + esc(t.title) + '" loading="lazy">'
    : '<div class="ph">' + ICO.img + '<span>' + (isPh ? 'صور الرحلة تتحط هنا' : 'صورة الرحلة') + '</span></div>';

  var badge = isPast
    ? '<span class="badge badge-soft">انتهت</span>'
    : (isPh
      ? '<span class="badge badge-soft">قريبًا</span>'
      : '<span class="badge">' + esc(t.category || 'رحلة') + '</span>');

  var meta = '';
  if (t.date) meta += '<span>' + ICO.cal + esc(t.date) + '</span>';
  if (t.duration) meta += '<span>' + ICO.clock + esc(t.duration) + '</span>';
  if (t.destination) meta += '<span>' + ICO.pin + esc(t.destination) + '</span>';

  var note = isPh
    ? '<div class="ph-note">البرنامج والسعر والتواريخ هينزلوا هنا أول ما الرحلة تتجهز.</div>'
    : (t.summary ? '<p class="trip-summary">' + esc(t.summary) + '</p>' : '');

  var price = isPh
    ? '<div class="amount">السعر: <small>بيتحدد</small></div>'
    : '<div class="amount">' + esc(t.price) + ' <small>جنيه للفرد</small></div>';

  return '' +
    '<article class="trip-card' + (isPh ? ' is-placeholder' : '') + (isPast ? ' is-ended' : '') + '">' +
      '<div class="trip-media">' + badge + media + '</div>' +
      '<div class="trip-body">' +
        '<h3>' + esc(t.title) + '</h3>' +
        (meta ? '<div class="trip-meta">' + meta + '</div>' : '') +
        note +
        (!isPast && t.offers && t.offers.length ? '<span class="offer-pill">' + ICO.gift + esc(t.offers[0]) + '</span>' : '') +
        '<div class="trip-price">' + price +
          '<a class="link" href="trip.html?trip=' + encodeURIComponent(t.id) + '">تفاصيل الرحلة ' + ICO.arrow + '</a>' +
        '</div>' +
      '</div>' +
    '</article>';
}

function renderHomeTrips(trips) {
  var host = document.getElementById('home-trips');
  if (!host) return;
  host.innerHTML = trips.slice(0, 3).map(tripCard).join('');
}

/* ---------- صفحة الرحلات ---------- */
function renderTripsPage(trips) {
  var host = document.getElementById('trips-list');
  if (!host) return;

  var chipsHost = document.getElementById('trip-filters');
  var cats = ['الكل'];
  trips.forEach(function (t) {
    if (t.category && cats.indexOf(t.category) === -1) cats.push(t.category);
  });

  function paint(cat) {
    var list = cat === 'الكل' ? trips : trips.filter(function (t) { return t.category === cat; });
    host.innerHTML = list.length
      ? list.map(tripCard).join('')
      : '<div class="empty" style="grid-column:1/-1">' + ICO.pin +
        '<h3>مفيش رحلات في القسم ده دلوقتي</h3>' +
        '<p>تابعنا، أول ما نعلن رحلة جديدة هتلاقيها هنا.</p></div>';
  }

  if (chipsHost && cats.length > 1) {
    chipsHost.innerHTML = cats.map(function (c, i) {
      return '<button class="chip' + (i === 0 ? ' is-active' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
    }).join('');
    chipsHost.addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      var all = chipsHost.querySelectorAll('.chip');
      for (var i = 0; i < all.length; i++) all[i].classList.remove('is-active');
      b.classList.add('is-active');
      paint(b.getAttribute('data-cat'));
    });
  }
  paint('الكل');
}

/* ---------- صفحة الرحلة ---------- */
function renderTripPage(trips) {
  var host = document.getElementById('trip-root');
  if (!host) return;

  var params = new URLSearchParams(window.location.search);
  var id = params.get('trip') || params.get('id');
  var t = trips.filter(function (x) { return x.id === id; })[0] || trips[0];

  if (!t) {
    host.innerHTML = '<div class="wrap" style="padding:60px 20px"><div class="empty">' +
      '<h3>الرحلة مش موجودة</h3><p>يمكن الرابط قديم. شوف كل الرحلات المتاحة.</p>' +
      '<p style="margin-top:18px"><a class="btn btn-navy" href="trips.html">كل الرحلات</a></p></div></div>';
    return;
  }

  document.title = t.title + ' | ترافيل ميكرز';
  var isPh = !!t.placeholder;
  var isPast = isPastTrip(t);
  var bk = tripBooking(t);
  var bookText = 'أنا جاي من الموقع — عايز أحجز رحلة ' + (t.shortTitle || t.destination || t.title) + (t.date ? ' (' + t.date + ')' : '');

  var facts = '';
  if (t.date) facts += '<span class="fact">' + ICO.cal + esc(t.date) + '</span>';
  if (t.duration) facts += '<span class="fact">' + ICO.clock + esc(t.duration) + '</span>';
  if (t.destination) facts += '<span class="fact">' + ICO.pin + esc(t.destination) + '</span>';

  var src = tripImg(t);
  var hasImg = imgSrc(src);
  var media = hasImg
    ? '<img src="' + src + '" alt="' + esc(t.title) + '" style="width:100%;height:100%;object-fit:cover">'
    : '<div class="ph" style="height:100%;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;color:rgba(255,255,255,.85);font-size:13.5px">' +
      ICO.img + '<span>صور الرحلة تتحط هنا</span></div>';

  var program = (t.program || []).map(function (d, i) {
    return '<div class="day">' +
      '<div class="dnum">' + esc(d.label || String(i + 1)) + '</div>' +
      '<div><h4>' + esc(d.title) + '</h4><p>' + esc(d.text) + '</p></div>' +
      '</div>';
  }).join('');

  var includes = (t.includes || []).map(function (x) { return '<li>' + ICO.check + '<span>' + esc(x) + '</span></li>'; }).join('');
  var excludes = (t.excludes || []).map(function (x) { return '<li>' + ICO.x + '<span>' + esc(x) + '</span></li>'; }).join('');

  var pay = bk.payment
    ? '<div class="pay-box">' +
        '<div class="pay-lbl">' + ICO.wallet + 'الدفع</div>' +
        '<div class="pay-line"><span>' + esc(bk.payment.label) + '</span><b dir="ltr">' + esc(bk.payment.number) + '</b></div>' +
      '</div>'
    : '';

  host.innerHTML = '' +
    '<section class="trip-hero">' +
      '<div class="wrap">' +
        '<div class="crumbs"><a href="index.html">الرئيسية</a><span>/</span><a href="trips.html">الرحلات</a><span>/</span><span>' + esc(t.title) + '</span></div>' +
        '<div class="inner">' +
          '<div>' +
            (isPast
              ? '<span class="eyebrow"><span class="dot"></span> انتهت · ' + esc(t.category || 'رحلة') + '</span>'
              : (isPh
                ? '<span class="eyebrow"><span class="dot"></span> صفحة نموذج — في انتظار برنامج الرحلة</span>'
                : '<span class="eyebrow"><span class="dot"></span> ' + esc(t.category || 'رحلة') + ' · ' + esc(t.duration || '') + '</span>')) +
            '<h1>' + esc(t.title) + '</h1>' +
            '<p class="sub">' + esc(t.summary || '') + '</p>' +
            '<div class="facts">' + facts + '</div>' +
          '</div>' +
          '<div class="trip-hero-media">' + media + '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<section class="section section-sand">' +
      '<div class="wrap trip-layout">' +
        '<div>' +
          (t.intro ? '<div class="panel"><h2>' + ICO.img + 'عن الرحلة</h2><p>' + esc(t.intro) + '</p></div>' : '') +
          '<div class="panel">' +
            '<h2>' + ICO.cal + 'البرنامج</h2>' +
            (program || '<p class="muted-placeholder">البرنامج اليومي بيتكتب هنا.</p>') +
          '</div>' +
          '<div class="panel">' +
            '<h2>' + ICO.check + 'داخل في السعر</h2>' +
            (includes ? '<ul class="list-check">' + includes + '</ul>' : '<p class="muted-placeholder">القايمة بتتكتب هنا.</p>') +
          '</div>' +
          '<div class="panel">' +
            '<h2>' + ICO.x + 'مش داخل في السعر</h2>' +
            (excludes ? '<ul class="list-x">' + excludes + '</ul>' : '<p class="muted-placeholder">القايمة بتتكتب هنا.</p>') +
          '</div>' +
          (t.notes ? '<div class="panel"><h2>' + ICO.pin + 'ملاحظات مهمة</h2><p>' + esc(t.notes) + '</p></div>' : '') +
        '</div>' +

        '<aside class="booking-card">' +
          '<div class="book-brand"><img src="logo.svg" alt="ترافيل ميكرز" width="158" height="41"></div>' +
          '<div class="price-box">' +
            '<div class="lbl">سعر الفرد</div>' +
            '<div class="val">' + (isPh ? 'بيتحدد' : esc(t.price) + ' <small>جنيه</small>') + '</div>' +
            '<div class="note">' + esc(t.priceNote || (isPh ? 'السعر بيتكتب هنا أول ما البرنامج يجهز.' : '')) + '</div>' +
          '</div>' +
          (isPast
            ? '<div class="scarcity">' + ICO.cal + '<span>الرحلة دي انتهت ومبقاش فيها حجز</span></div>' +
              '<a class="btn btn-navy" href="trips.html">شوف الرحلات الجاية</a>' +
              '<p class="tiny">لو عايز رحلة زي دي، شوف الرحلات المتاحة أو اطلب رحلة على المقاس من صفحة الرحلات.</p>'
            : (t.offers && t.offers.length ? '<div class="offer-box">' + ICO.gift + '<span>' + esc(t.offers[0]) + '</span></div>' : '') +
              (bk.scarcity ? '<div class="scarcity">' + ICO.fire + '<span>' + esc(bk.scarcity) + '</span></div>' : '') +
              '<a class="btn btn-wa" href="' + waLink(bk.whatsapp, bookText) + '" target="_blank" rel="noopener">' + ICO.wa + 'احجز مكانك على واتساب</a>' +
              '<a class="btn btn-outline" href="tel:' + esc(bk.phone) + '" dir="ltr">' + ICO.phone + esc(bk.phone) + '</a>' +
              pay +
              '<p class="tiny">الحجز والتأكيد على واتساب، ومفيش أي دفع على الموقع.</p>') +
        '</aside>' +
      '</div>' +
    '</section>';
}

/* ---------- نموذج التواصل ---------- */
function wireContactForm(trips) {
  var form = document.getElementById('contact-form');
  if (!form) return;

  var select = document.getElementById('trip-select');
  if (select) {
    trips.forEach(function (t) {
      var o = document.createElement('option');
      o.value = t.title;
      o.textContent = t.title;
      select.appendChild(o);
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = (document.getElementById('f-name') || {}).value || '';
    var phone = (document.getElementById('f-phone') || {}).value || '';
    var trip = (document.getElementById('trip-select') || {}).value || '';
    var msg = (document.getElementById('f-msg') || {}).value || '';

    var text = 'أنا جاي من الموقع — أنا ' + name.trim() +
      (phone.trim() ? '\nرقم الموبايل: ' + phone.trim() : '') +
      (trip ? '\nبخصوص: ' + trip : '') +
      (msg.trim() ? '\n' + msg.trim() : '');
    window.open(waLink(WA_NUMBER, text), '_blank', 'noopener');
  });
}

/* ---------- الرحلة القادمة في الهيرو ---------- */
function wireHeroLabel(trips) {
  var lbl = document.querySelector('.hc-label');
  if (!lbl) return;
  var first = trips[0];
  if (first && isPastTrip(first)) lbl.textContent = 'انتهت';
}

/* ---------- خانات فاضية في الفوتر ---------- */
function hideFooterPlaceholders() {
  var footer = document.querySelector('.site-footer');
  if (!footer) return;
  var els = footer.querySelectorAll('li, .footer-bottom > span');
  for (var i = 0; i < els.length; i++) {
    if (els[i].textContent.indexOf('بيتكتب هنا') !== -1) els[i].style.display = 'none';
  }
}

/* ---------- التشغيل ---------- */
document.addEventListener('DOMContentLoaded', function () {
  wireNav();
  wireYear();
  wireWhatsApp();
  hideFooterPlaceholders();
  loadTrips().then(function (trips) {
    renderHomeTrips(trips);
    wireHeroLabel(trips);
    renderTripsPage(trips);
    renderTripPage(trips);
    wireContactForm(trips);
    wireWhatsApp();
  });
});
