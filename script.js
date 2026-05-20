/* =====================================================
   AMBICA HOME DECOR — LUXURY JS
===================================================== */

/* ===== PAGE LOADER ===== */
window.addEventListener('load', function () {
  setTimeout(function () {
    var loader = document.getElementById('pageLoader');
    if (loader) loader.classList.add('hidden');
  }, 2000);
});

/* ===== CUSTOM CURSOR ===== */
var cursor = document.getElementById('cursor');
var cursorFollower = document.getElementById('cursorFollower');
var cursorX = 0, cursorY = 0;
var followerX = 0, followerY = 0;

document.addEventListener('mousemove', function (e) {
  cursorX = e.clientX;
  cursorY = e.clientY;
  if (cursor) {
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
  }
});

function animateFollower() {
  followerX += (cursorX - followerX) * 0.12;
  followerY += (cursorY - followerY) * 0.12;
  if (cursorFollower) {
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';
  }
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .cat-card, .g-card, .product-card').forEach(function (el) {
  el.addEventListener('mouseenter', function () {
    if (cursor) cursor.style.transform = 'translate(-50%,-50%) scale(2)';
    if (cursorFollower) { cursorFollower.style.width = '60px'; cursorFollower.style.height = '60px'; }
  });
  el.addEventListener('mouseleave', function () {
    if (cursor) cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    if (cursorFollower) { cursorFollower.style.width = '36px'; cursorFollower.style.height = '36px'; }
  });
});

/* ===== HEADER SCROLL ===== */
var header = document.getElementById('header');
window.addEventListener('scroll', function () {
  if (!header) return;
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

/* ===== MOBILE MENU ===== */
var hamburger = document.getElementById('hamburger');
var mobileOverlay = document.getElementById('mobileOverlay');
var mobileClose = document.getElementById('mobileClose');

if (hamburger) hamburger.addEventListener('click', function () {
  mobileOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
});
if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);

document.querySelectorAll('.mobile-link').forEach(function (link) {
  link.addEventListener('click', closeMobileMenu);
});

function closeMobileMenu() {
  if (mobileOverlay) mobileOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

/* ===== REVEAL ON SCROLL ===== */
function revealElements() {
  var elements = document.querySelectorAll('.reveal-up:not(.revealed)');
  elements.forEach(function (el, i) {
    var rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      setTimeout(function () {
        el.classList.add('revealed');
      }, i * 80);
    }
  });
}
window.addEventListener('scroll', revealElements, { passive: true });
window.addEventListener('load', function () { setTimeout(revealElements, 100); });

/* ===== SMOOTH NAV SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    var id = this.getAttribute('href');
    var target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      closeMobileMenu();
    }
  });
});

/* ===== PRODUCT FILTER TABS ===== */
var filterTabs = document.querySelectorAll('.filter-tab');
filterTabs.forEach(function (tab) {
  tab.addEventListener('click', function () {
    filterTabs.forEach(function (t) { t.classList.remove('active'); });
    this.classList.add('active');
    var filter = this.getAttribute('data-filter');
    filterProducts(filter);
  });
});

function filterProducts(filter) {
  var cards = document.querySelectorAll('.product-card');
  cards.forEach(function (card) {
    if (filter === 'all') {
      card.classList.remove('hidden');
      card.style.animation = 'none';
      card.offsetHeight;
      card.style.animation = '';
    } else {
      var cat = card.getAttribute('data-cat');
      if (cat === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    }
  });
}

/* ===== IMAGE PREVIEW MODAL ===== */
function openPreview(src, title, desc) {
  var modal = document.getElementById('previewModal');
  var img = document.getElementById('previewImg');
  var t = document.getElementById('previewTitle');
  var d = document.getElementById('previewDesc');
  if (!modal) return;
  img.src = src;
  t.innerHTML = title;
  d.innerHTML = desc;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePreview() {
  var modal = document.getElementById('previewModal');
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
}

/* ===== INQUIRY MODAL ===== */
function openInquiryModal(productName) {
  var modal = document.getElementById('inquiryModal');
  var pName = document.getElementById('inquiryProductName');
  if (!modal) return;
  if (pName) pName.textContent = productName;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeInquiryModal() {
  var modal = document.getElementById('inquiryModal');
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
}

function submitInquiryModal(e) {
  e.preventDefault();
  var name = document.getElementById('iq-name').value;
  var phone = document.getElementById('iq-phone').value;
  var msg = document.getElementById('iq-msg').value;
  var product = document.getElementById('inquiryProductName').textContent;
  var text = encodeURIComponent(
    'Hello Ambica Home Decor,\n\n' +
    'Product Inquiry: ' + product + '\n' +
    'Name: ' + name + '\n' +
    'Phone: ' + phone + '\n' +
    (msg ? 'Message: ' + msg : '') + '\n\n' +
    'Please share more details.'
  );
  window.open('https://wa.me/919081622516?text=' + text, '_blank');
  closeInquiryModal();
}

/* ===== CONTACT FORM ===== */
function submitContactForm(e) {
  e.preventDefault();
  var name = document.getElementById('c-name').value;
  var phone = document.getElementById('c-phone').value;
  var interest = document.getElementById('c-interest').value;
  var message = document.getElementById('c-message').value;
  var text = encodeURIComponent(
    'Hello Ambica Home Decor,\n\n' +
    'I want to send an inquiry.\n\n' +
    'Name: ' + name + '\n' +
    'Phone: ' + phone + '\n' +
    'Interested In: ' + interest + '\n' +
    'Message: ' + message + '\n\n' +
    'Please contact me with more details.'
  );
  window.open('https://wa.me/919081622516?text=' + text, '_blank');
}

/* ===== TESTIMONIAL SLIDER ===== */
var tCards = document.querySelectorAll('.testimonial-card');
var tTrack = document.getElementById('testimonialsTrack');
var tDotsContainer = document.getElementById('tDots');
var tCurrent = 0;

if (tCards.length > 0) {
  tCards.forEach(function (_, i) {
    var dot = document.createElement('div');
    dot.className = 't-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', function () { goToSlide(i); });
    if (tDotsContainer) tDotsContainer.appendChild(dot);
  });
}

function goToSlide(n) {
  tCurrent = n;
  if (tTrack) tTrack.scrollTo({ left: n * tTrack.clientWidth, behavior: 'smooth' });
  var dots = document.querySelectorAll('.t-dot');
  dots.forEach(function (d, i) { d.classList.toggle('active', i === n); });
}

var tPrev = document.getElementById('tPrev');
var tNext = document.getElementById('tNext');
if (tPrev) tPrev.addEventListener('click', function () {
  goToSlide((tCurrent - 1 + tCards.length) % tCards.length);
});
if (tNext) tNext.addEventListener('click', function () {
  goToSlide((tCurrent + 1) % tCards.length);
});

setInterval(function () {
  if (tCards.length > 0) goToSlide((tCurrent + 1) % tCards.length);
}, 5000);

/* ===== ESC KEY CLOSE ===== */
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closePreview();
    closeInquiryModal();
    closeMobileMenu();
  }
});

/* ===== HEADER ACTIVE NAV HIGHLIGHT ===== */
var sections = document.querySelectorAll('section[id]');
var navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', function () {
  var scrollPos = window.scrollY + 120;
  sections.forEach(function (sec) {
    if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      navLinks.forEach(function (link) {
        link.classList.remove('active-nav');
        if (link.getAttribute('href') === '#' + sec.id) {
          link.classList.add('active-nav');
        }
      });
    }
  });
}, { passive: true });

/* ===== PARALLAX HERO ===== */
var heroBg = document.querySelector('.hero-bg');
window.addEventListener('scroll', function () {
  if (!heroBg) return;
  var scrolled = window.scrollY;
  if (scrolled < window.innerHeight) {
    heroBg.style.transform = 'scale(1) translateY(' + scrolled * 0.25 + 'px)';
  }
}, { passive: true });
