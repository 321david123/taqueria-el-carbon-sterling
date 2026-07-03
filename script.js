/* =====================================================
   Taqueria El Carbon — interactions
   ===================================================== */
(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = '2026';

  /* ============================================================
     MENU DATA
     Representative taquería menu. Item names reflect the real
     specialties (tacos al carbón / carne asada). Prices are not
     listed here — the on-page disclaimer asks guests to call for
     today's exact offerings and current pricing.
     ============================================================ */
  const MENU = [
    { section: 'Tacos al Carbón', items: [
      { name: 'Taco de Asada', desc: 'Steak grilled al carbón, onion, cilantro and lime on a warm corn tortilla.' },
      { name: 'Taco de Pastor', desc: 'Marinated al pastor pork with a touch of pineapple, onion and cilantro.' },
      { name: 'Taco de Chorizo', desc: 'House Mexican chorizo, griddled crisp, with onion and cilantro.' },
      { name: 'Taco de Carnitas', desc: 'Slow-cooked pork carnitas, onion, cilantro and fresh salsa.' },
      { name: 'Taco de Pollo', desc: 'Grilled marinated chicken, onion and cilantro on double corn tortillas.' },
      { name: 'Taco de Lengua', desc: 'Tender beef tongue, onion, cilantro and a squeeze of lime.' },
    ]},
    { section: 'Burritos', items: [
      { name: 'Burrito de Asada', desc: 'Grilled steak al carbón, rice, beans, pico de gallo and cheese in a flour tortilla.' },
      { name: 'Burrito de Pastor', desc: 'Al pastor pork, rice, beans, onion, cilantro and salsa.' },
      { name: 'Burrito California', desc: 'Steak, cheese dip, rice, beans, sour cream and guacamole.' },
      { name: 'Burrito de Pollo', desc: 'Grilled chicken, rice, beans, lettuce, tomato and cheese.' },
      { name: 'Bean & Cheese Burrito', desc: 'Refried beans and melted cheese — simple and satisfying.' },
    ]},
    { section: 'Tortas', items: [
      { name: 'Torta de Asada', desc: 'Grilled steak, beans, lettuce, tomato, avocado, jalapeño and mayo on toasted bread.' },
      { name: 'Torta de Milanesa', desc: 'Breaded steak, beans, lettuce, tomato, avocado and cheese.' },
      { name: 'Torta de Pastor', desc: 'Al pastor pork, beans, avocado, onion and cilantro, pressed warm.' },
      { name: 'Torta Cubana', desc: 'A stacked torta with steak, ham, chorizo, cheese and all the fixings.' },
    ]},
    { section: 'Quesadillas', items: [
      { name: 'Quesadilla de Asada', desc: 'Flour tortilla, melted cheese and grilled steak with salsa on the side.' },
      { name: 'Quesadilla de Pastor', desc: 'Melted cheese and marinated al pastor pork, onion and cilantro.' },
      { name: 'Quesadilla de Pollo', desc: 'Grilled chicken and cheese with fresh pico de gallo.' },
      { name: 'Cheese Quesadilla', desc: 'A big flour tortilla folded over plenty of melted cheese.' },
    ]},
    { section: 'Platos', items: [
      { name: 'Plato de Carne Asada', desc: 'Grilled steak al carbón with rice, beans, salad and warm tortillas.' },
      { name: 'Plato de Pollo Asado', desc: 'Grilled marinated chicken with rice, beans and tortillas.' },
      { name: 'Carnitas Plate', desc: 'Slow-cooked carnitas with rice, beans, pico de gallo and tortillas.' },
      { name: 'Fajitas', desc: 'Steak or chicken grilled with peppers and onions, rice, beans and tortillas.' },
      { name: 'Tacos Plate (3)', desc: 'Three tacos al carbón of your choice with rice and beans.' },
    ]},
    { section: 'Extras & Sides', items: [
      { name: 'Chips & Salsa', desc: 'Crispy tortilla chips with our fresh house salsa.' },
      { name: 'Guacamole', desc: 'Made fresh with avocado, lime, onion and cilantro.' },
      { name: 'Rice & Beans', desc: 'Mexican rice and refried beans.' },
      { name: 'Elote', desc: 'Grilled street corn with mayo, cheese, lime and chile.' },
      { name: 'Extra Tortillas', desc: 'A warm stack of corn or flour tortillas.' },
    ]},
    { section: 'Bebidas', items: [
      { name: 'Horchata', desc: 'House-made cinnamon rice drink, served ice cold.' },
      { name: 'Agua de Jamaica', desc: 'Refreshing hibiscus agua fresca.' },
      { name: 'Jarritos', desc: 'Classic Mexican soda — assorted flavors.' },
      { name: 'Mexican Coca-Cola', desc: 'The glass bottle, made with cane sugar.' },
      { name: 'Fountain Drink', desc: 'Assorted soft drinks with free refills.' },
    ]},
  ];

  /* ---------- Build menu tabs + panels ---------- */
  const tabsEl = document.getElementById('menuTabs');
  const panelsEl = document.getElementById('menuPanels');
  if (tabsEl && panelsEl) {
    MENU.forEach((group, i) => {
      const id = 'mp-' + i;

      const tab = document.createElement('button');
      tab.className = 'menu__tab' + (i === 0 ? ' is-active' : '');
      tab.textContent = group.section;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      tab.setAttribute('aria-controls', id);
      tabsEl.appendChild(tab);

      tab.tabIndex = i === 0 ? 0 : -1;

      const panel = document.createElement('div');
      panel.className = 'menu__panel' + (i === 0 ? ' is-active' : '');
      panel.id = id;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('tabindex', '0');
      if (i !== 0) panel.hidden = true;

      const list = document.createElement('div');
      list.className = 'menu__items';
      group.items.forEach((it) => {
        const item = document.createElement('div');
        item.className = 'menu__item';
        const desc = it.desc ? `<p class="menu__item-desc">${it.desc}</p>` : '';
        const price = it.price ? `<span class="menu__item-price">${it.price}</span>` : '';
        item.innerHTML = `
          <div class="menu__item-head">
            <span class="menu__item-name">${it.name}</span>
            <span class="menu__dots" aria-hidden="true"></span>
          </div>
          ${price}
          ${desc}`;
        list.appendChild(item);
      });
      panel.appendChild(list);
      panelsEl.appendChild(panel);

      tab.addEventListener('click', () => activateTab(i));
    });

    const allTabs = () => Array.from(tabsEl.querySelectorAll('.menu__tab'));
    function activateTab(idx, focus) {
      const tabs = allTabs();
      const panels = panelsEl.querySelectorAll('.menu__panel');
      tabs.forEach((t, j) => {
        const on = j === idx;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach((p, j) => {
        const on = j === idx;
        p.classList.toggle('is-active', on);
        p.hidden = !on;
      });
      const active = tabs[idx];
      if (active) {
        active.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        if (focus) active.focus();
      }
    }

    // Keyboard arrow navigation (WAI-ARIA tablist pattern)
    tabsEl.addEventListener('keydown', (e) => {
      const tabs = allTabs();
      const current = tabs.indexOf(document.activeElement);
      if (current === -1) return;
      let next = null;
      if (e.key === 'ArrowRight') next = (current + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next !== null) { e.preventDefault(); activateTab(next, true); }
    });
  }

  /* ---------- Build reviews ---------- */
  const REVIEWS = [
    { stars: 5, quote: 'Best tacos ever. The steak tacos are amazing!', author: 'Local guest', source: 'From our guests' },
    { stars: 5, quote: 'The carne asada tacos, chorizo tacos and burritos were all absolutely delicious.', author: 'Local guest', source: 'From our guests' },
    { stars: 5, quote: 'Authentic! Awesome food and service — a must-visit for authentic Mexican flavors.', author: 'Local guest', source: 'From our guests' },
    { stars: 5, quote: 'Still say Taqueria El Carbon is one of the best Mexican spots around.', author: 'Sterling regular', source: 'From our guests' },
  ];
  const revWrap = document.getElementById('reviewsWrapper');
  if (revWrap) {
    REVIEWS.forEach((r) => {
      const slide = document.createElement('div');
      slide.className = 'swiper-slide review';
      slide.innerHTML = `
        <div class="review__stars" aria-label="${r.stars} out of 5 stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
        <p class="review__quote">${r.quote}</p>
        <div class="review__author">${r.author}</div>
        <div class="review__source">${r.source}</div>`;
      revWrap.appendChild(slide);
    });
  }

  /* ============================================================
     NAV solidify + overlay
     ============================================================ */
  const nav = document.getElementById('nav');
  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 60) nav.classList.add('is-solid');
      else nav.classList.remove('is-solid');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  const toggle = document.getElementById('navToggle');
  const overlay = document.getElementById('overlayMenu');
  const closeMenu = () => {
    document.body.classList.remove('menu-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    if (overlay) overlay.setAttribute('aria-hidden', 'true');
  };
  if (toggle && overlay) {
    toggle.addEventListener('click', () => {
      const open = document.body.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      overlay.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (open) {
        const first = overlay.querySelector('a');
        if (first) first.focus();
      }
    });
    overlay.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  /* ============================================================
     Lenis smooth scroll
     ============================================================ */
  let lenis = null;
  if (!prefersReduced && typeof Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  // anchor links -> lenis or native
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id === '#' || id === '#top') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -70 });
      else target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ============================================================
     GSAP reveals + parallax
     ============================================================ */
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) lenis.on('scroll', ScrollTrigger.update);

    if (!prefersReduced) {
      gsap.to('.hero__img', {
        yPercent: 14, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });

      gsap.utils.toArray('.sig__img img').forEach((img) => {
        const row = img.closest('.sig__row');
        if (!row) return;
        gsap.fromTo(img, { yPercent: -6 }, {
          yPercent: 6, ease: 'none',
          scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    }
  }

  /* ---------- IntersectionObserver reveals ---------- */
  const revealEls = [];
  document.querySelectorAll('.story__text, .story__media, .sig__copy, .sig__img, .feature, .visit__info, .visit__map, .banner__inner, .menu__head, .sig__head, .features__head')
    .forEach((el) => { el.classList.add('reveal'); revealEls.push(el); });
  document.querySelectorAll('.sig__img').forEach((el) => el.classList.add('reveal-img'));

  if (prefersReduced) {
    revealEls.forEach((el) => el.classList.add('is-in'));
    document.querySelectorAll('.reveal-img').forEach((el) => el.classList.add('is-in'));
  } else if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
    document.querySelectorAll('.reveal-img').forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
    document.querySelectorAll('.reveal-img').forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Stat counters ---------- */
  const counters = document.querySelectorAll('.stat__num[data-count]');
  const animateCount = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    if (prefersReduced) { el.textContent = target.toFixed(decimals) + suffix; return; }
    const dur = 1400; const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (counters.length && 'IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach((c) => cio.observe(c));
  } else {
    counters.forEach((c) => animateCount(c));
  }

  /* ============================================================
     Swipers
     ============================================================ */
  if (typeof Swiper !== 'undefined') {
    if (document.querySelector('.gallery__swiper')) {
      new Swiper('.gallery__swiper', {
        slidesPerView: 'auto', spaceBetween: 18, centeredSlides: false, grabCursor: true,
        navigation: { nextEl: '.gallery__swiper .swiper-button-next', prevEl: '.gallery__swiper .swiper-button-prev' },
        pagination: { el: '.gallery__swiper .swiper-pagination', clickable: true },
        breakpoints: { 768: { spaceBetween: 28 } },
      });
    }

    if (document.querySelector('.reviews__swiper')) {
      new Swiper('.reviews__swiper', {
        slidesPerView: 1, spaceBetween: 40, loop: REVIEWS.length > 1,
        autoplay: prefersReduced ? false : { delay: 5500, disableOnInteraction: false },
        pagination: { el: '.reviews__pag', clickable: true },
      });
    }
  }
})();
