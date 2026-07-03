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
     specialties (tacos al carbón / carne asada); prices are
     illustrative — the on-page disclaimer asks guests to call
     for today's exact offerings and pricing.
     ============================================================ */
  const MENU = [
    { section: 'Tacos al Carbón', items: [
      { name: 'Taco de Asada', desc: 'Steak grilled al carbón, onion, cilantro and lime on a warm corn tortilla.', price: '$3.25' },
      { name: 'Taco de Pastor', desc: 'Marinated al pastor pork with a touch of pineapple, onion and cilantro.', price: '$3.00' },
      { name: 'Taco de Chorizo', desc: 'House Mexican chorizo, griddled crisp, with onion and cilantro.', price: '$3.00' },
      { name: 'Taco de Carnitas', desc: 'Slow-cooked pork carnitas, onion, cilantro and fresh salsa.', price: '$3.00' },
      { name: 'Taco de Pollo', desc: 'Grilled marinated chicken, onion and cilantro on double corn tortillas.', price: '$3.00' },
      { name: 'Taco de Lengua', desc: 'Tender beef tongue, onion, cilantro and a squeeze of lime.', price: '$3.50' },
    ]},
    { section: 'Burritos', items: [
      { name: 'Burrito de Asada', desc: 'Grilled steak al carbón, rice, beans, pico de gallo and cheese in a flour tortilla.', price: '$9.50' },
      { name: 'Burrito de Pastor', desc: 'Al pastor pork, rice, beans, onion, cilantro and salsa.', price: '$9.00' },
      { name: 'Burrito California', desc: 'Steak, cheese dip, rice, beans, sour cream and guacamole.', price: '$10.00' },
      { name: 'Burrito de Pollo', desc: 'Grilled chicken, rice, beans, lettuce, tomato and cheese.', price: '$9.00' },
      { name: 'Bean & Cheese Burrito', desc: 'Refried beans and melted cheese — simple and satisfying.', price: '$6.00' },
    ]},
    { section: 'Tortas', items: [
      { name: 'Torta de Asada', desc: 'Grilled steak, beans, lettuce, tomato, avocado, jalapeño and mayo on toasted bread.', price: '$9.00' },
      { name: 'Torta de Milanesa', desc: 'Breaded steak, beans, lettuce, tomato, avocado and cheese.', price: '$9.00' },
      { name: 'Torta de Pastor', desc: 'Al pastor pork, beans, avocado, onion and cilantro, pressed warm.', price: '$8.50' },
      { name: 'Torta Cubana', desc: 'A stacked torta with steak, ham, chorizo, cheese and all the fixings.', price: '$10.00' },
    ]},
    { section: 'Quesadillas', items: [
      { name: 'Quesadilla de Asada', desc: 'Flour tortilla, melted cheese and grilled steak with salsa on the side.', price: '$8.50' },
      { name: 'Quesadilla de Pastor', desc: 'Melted cheese and marinated al pastor pork, onion and cilantro.', price: '$8.00' },
      { name: 'Quesadilla de Pollo', desc: 'Grilled chicken and cheese with fresh pico de gallo.', price: '$8.00' },
      { name: 'Cheese Quesadilla', desc: 'A big flour tortilla folded over plenty of melted cheese.', price: '$6.00' },
    ]},
    { section: 'Platos', items: [
      { name: 'Plato de Carne Asada', desc: 'Grilled steak al carbón with rice, beans, salad and warm tortillas.', price: '$13.00' },
      { name: 'Plato de Pollo Asado', desc: 'Grilled marinated chicken with rice, beans and tortillas.', price: '$12.00' },
      { name: 'Carnitas Plate', desc: 'Slow-cooked carnitas with rice, beans, pico de gallo and tortillas.', price: '$12.00' },
      { name: 'Fajitas', desc: 'Steak or chicken grilled with peppers and onions, rice, beans and tortillas.', price: '$13.00' },
      { name: 'Tacos Plate (3)', desc: 'Three tacos al carbón of your choice with rice and beans.', price: '$10.00' },
    ]},
    { section: 'Extras & Sides', items: [
      { name: 'Chips & Salsa', desc: 'Crispy tortilla chips with our fresh house salsa.', price: '$3.00' },
      { name: 'Guacamole', desc: 'Made fresh with avocado, lime, onion and cilantro.', price: '$4.00' },
      { name: 'Rice & Beans', desc: 'Mexican rice and refried beans.', price: '$3.50' },
      { name: 'Elote', desc: 'Grilled street corn with mayo, cheese, lime and chile.', price: '$4.00' },
      { name: 'Extra Tortillas', desc: 'A warm stack of corn or flour tortillas.', price: '$1.50' },
    ]},
    { section: 'Bebidas', items: [
      { name: 'Horchata', desc: 'House-made cinnamon rice drink, served ice cold.', price: '$3.00' },
      { name: 'Agua de Jamaica', desc: 'Refreshing hibiscus agua fresca.', price: '$3.00' },
      { name: 'Jarritos', desc: 'Classic Mexican soda — assorted flavors.', price: '$2.25' },
      { name: 'Mexican Coca-Cola', desc: 'The glass bottle, made with cane sugar.', price: '$2.50' },
      { name: 'Fountain Drink', desc: 'Assorted soft drinks with free refills.', price: '$2.00' },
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
        item.innerHTML = `
          <div class="menu__item-head">
            <span class="menu__item-name">${it.name}</span>
            <span class="menu__dots" aria-hidden="true"></span>
          </div>
          <span class="menu__item-price">${it.price}</span>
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
    { stars: 5, quote: 'Best tacos ever. The steak tacos are amazing!', author: 'Local guest', source: 'Google' },
    { stars: 5, quote: 'The carne asada tacos, chorizo tacos and burritos were all absolutely delicious.', author: 'Local guest', source: 'Google' },
    { stars: 5, quote: 'Authentic! Awesome food and service — a must-visit for authentic Mexican flavors.', author: 'Local guest', source: 'Google' },
    { stars: 5, quote: 'Still say Taqueria El Carbon is one of the best Mexican spots around.', author: 'Sterling regular', source: 'Google' },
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
