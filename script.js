/* ===================================================
   GO VEG JAPAN — by Marie
   Holistic wellbeing + local community
   Plain HTML/CSS/JS engine: preloader, content,
   reveal, parallax, petals, magnetic, smooth-scroll.
   Degrades gracefully if GSAP / Lenis fail to load.
   =================================================== */
(function () {
  'use strict';

  /* ---------- image helpers (Unsplash) ---------- */
  var U = function (id, w) {
    if (/^https?:\/\//i.test(id) || !/^photo-/.test(id)) return id;
    return 'https://images.unsplash.com/' + id +
      '?auto=format&fit=crop&w=' + (w || 900) + '&q=80';
  };
  var IMG = {
    produce: 'photo-1597362925123-77861d3fbac7',
    matcha:  'photo-1753009712870-a40156af0b6d',
    farmer:  'photo-1683506684881-efbb5203eacf',
    tea:     'photo-1606377695906-236fdfcef767',
    selfcare: 'assets/images/self-care.png',
    miso:    'photo-1680137248903-7af5d51a3350',
    paddy:   'photo-1604384041761-71d680147eb7',
    /* pantry ingredient photos */
    p_miso:     'photo-1744116927815-a04ba6629cf3',
    p_matcha:   'photo-1757582892842-0d12968b8f2c',
    p_umeboshi: 'photo-1685013360413-00e0d4b93e8a', /* Japanese pickled foods */
    p_kombu:    'photo-1565557623262-b51c2513a641', /* seaweed/kelp dish */
    p_tofu:     'photo-1744612190414-f8844313befb',
    p_ginger:   'photo-1741517802684-ba07c444a5d2',
    p_genmai:   'photo-1680137248876-6ad53db8caef',
    p_goma:     'photo-1705026042359-2d5b761845f3',
    p_yomogi:   'photo-1760074057726-53a88633cf67', /* dried herb/green tea leaves */
    p_sencha:   'photo-1622704430654-efc23177434a',
    dosa:       'assets/images/community_cafe.png',
    education: 'assets/images/education.png',
    giftbox:    'photo-1640253621222-df2a9bb04256',
    marketstall:'assets/images/gathering.png',
    garden:     'photo-1611843467160-25afb8df1074',
    basket:     'photo-1741650594743-4d97ed56d195',
    ig_tokoroten: 'photo-1565557623262-b51c2513a641', /* seaweed jelly texture */
    ig_sobako:    'photo-1714842981153-ffeaf74e7a1a', /* bowl of flour */
    ig_rakugan:   'photo-1640253621222-df2a9bb04256', /* gift box / confection */
    ig_shiraae:   'photo-1744612190414-f8844313befb'  /* tofu dish */
  };

  /* small leaf glyph (matches the brand mark), tinted white for cards */
  var LEAF = '<svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="overflow:visible">' +
    '<g transform="rotate(16 24 27)"><ellipse cx="25" cy="11" rx="5" ry="7.4" fill="rgba(255,255,255,.92)" stroke="none"></ellipse><path d="M25 17 V40"></path></g>' +
    '<g transform="rotate(-16 24 27)"><path d="M19 5 V13 M24 4 V13 M29 5 V13 M19 13 H29 M24 13 V40"></path></g></svg>';

  function ic(path) {
    return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + path + '</svg>';
  }

  /* ---------- CONTENT ---------- */
  var DATA = {
    /* A gentle week — wellbeing woven through ordinary days */
    rituals: [
      { day: 'Mon', name: 'Begin Soft', color: '#7AA66C', items: [
        ['Body', 'Warm water with ginger on waking'],
        ['Mind', 'Three slow breaths before the phone'],
        ['Table', 'A bowl of miso to wake the gut'] ] },
      { day: 'Tue', name: 'Roots & Greens', color: '#355E3B', items: [
        ['Body', 'A short walk after lunch'],
        ['Mind', 'Name one thing you are grateful for'],
        ['Table', 'Root vegetables, simmered slow'] ] },
      { day: 'Wed', name: 'The Quiet Cup', color: '#D8A74E', items: [
        ['Body', 'Loosen the shoulders and neck'],
        ['Mind', 'Ten minutes of doing nothing'],
        ['Table', 'Sencha, steeped and savoured'] ] },
      { day: 'Thu', name: 'Ferment & Mend', color: '#7A5C3E', items: [
        ['Body', 'A little earlier to bed'],
        ['Mind', 'Write one worry down, set it aside'],
        ['Table', 'Pickles and fermented foods'] ] },
      { day: 'Fri', name: 'Gather', color: '#A8C686', items: [
        ['Body', 'Cook beside someone you like'],
        ['Mind', 'Call a neighbour or an elder'],
        ['Table', 'A shared, unhurried meal'] ] },
      { day: 'Sat', name: 'Garden Hours', color: '#7AA66C', items: [
        ['Body', 'Hands in the soil for a while'],
        ['Mind', 'Notice the season turning'],
        ['Table', 'Whatever is freshest, simply dressed'] ] },
      { day: 'Sun', name: 'Rest & Reset', color: '#355E3B', items: [
        ['Body', 'A long, warm bath'],
        ['Mind', 'Plan gently, expect little'],
        ['Table', 'Rice porridge — kind to the body'] ] }
    ],

    /* Ways to take part — experiences, not products */
    experiences: [
      { tag: 'Tour',      name: 'Virtual Visits',     img: IMG.paddy,
        desc: 'Special invitation to visit places where Japanese veg-friendly ingredients are made and harvested — meet the professionals from your living room and trace nature\u2019s bounty from soil to bowl.' },
      { tag: 'Workshop',  name: 'Cooking & Craft Workshop', img: IMG.miso,
        desc: 'Small, hands-on sessions in your community, neighbourhood cafe and kitchen — cook a simple dish or make crafts, and enjoy casual but engaging conversation over a cup of tea afterwards.' },
      { tag: 'Seasonal',  name: 'Letters from Japan',      img: IMG.giftbox,
        desc: 'A letter with seasonal sample items such as food, tea and small crafts from Japan for you to try in real — handed to you by our local staff at the event/workshop venue.' },
      { tag: 'Gathering', name: 'Pop-ups & Event Booths', img: IMG.marketstall,
        desc: 'Meet us at our pop-up stands and event booths in your nearby city. Explore what we can create together for a healthier, connected community through food and local tradition.' },
      { tag: 'Ritual',    name: 'Self-Care',     img: IMG.selfcare,
        desc: 'Slow moment to reconnect with yourself — discover ways to incorporate Japanese food culture and mindfulness practices into your daily routine.' },
      { tag: 'Cafe', name: 'Community Cafe', img: IMG.dosa,
        desc: 'We support opening a cafe run by your community where Japanese ingredients meet Indian cuisine — local hands, local jobs, shared tables.' },
      { tag: 'Education', name: 'Education',    img: IMG.education,
        desc: 'We offer school outreach programs — inspiring students through interactive lessons to explore Japanese food culture and healthy living.' },
      { tag: 'Garden',    name: 'Community Kitchen Garden', img: IMG.garden,
        desc: 'Shared plots where neighbours grow herbs and vegetables together — a deeper understanding of what you eat makes your life rich in wellness.' }
    ],

    /* Rooted in the local community — long-term scope */
    community: [
      { icon: ic('<path d="M4 20v-5a8 8 0 0 1 16 0v5"/><path d="M12 7V3"/><path d="M8 11h8"/>'),
        sub: 'Connect', title: 'Farmers \u2194 Tables',
        desc: 'We link growers directly with the people who eat — farm tours, workshops and letters that shorten the distance between soil and plate.' },
      { icon: ic('<path d="M3 21h18"/><path d="M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h6v6"/>'),
        sub: 'Economy', title: 'Local-grown, Local-eaten',
        desc: 'Sourcing and eating close to home adds unique value where it is made — helping stabilise the local economy, season by season.' },
      { icon: ic('<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/>'),
        sub: 'Care', title: 'Looking in on Elders',
        desc: 'On behalf of family members working far from home, our local carers check in on elderly neighbors — and carry word gently back the other way.' },
      { icon: ic('<path d="M4 6h16"/><path d="M4 6v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6"/><path d="M9 10h6M9 14h4"/>'),
        sub: 'Learn', title: 'Curiosity & Language',
        desc: 'Our recipes and stories double as a gentle learning tool — sparking intellectual curiosity and fostering self-reliance through proactive learning.' },
      { icon: ic('<circle cx="12" cy="8" r="4"/><path d="M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/>'),
        sub: 'Work', title: 'Dignified Local Jobs',
        desc: 'We offer support to empower your community with self-sufficiency as a goal.' }
    ],

    /* Journal */
    journal: [
      { tag: 'Wellbeing', date: 'Spring', author: 'Marie', img: IMG.produce,
        title: 'We are what we eat',
        desc: 'Why a holistic table — not a diet — is the gentlest, most sustainable place to begin caring for body and mind.' },
      { tag: 'First-Aid', date: 'Summer', author: 'Marie', img: IMG.miso,
        title: 'The Japanese pantry as medicine',
        desc: 'Umeboshi for a tired stomach, ginger for the cold months — small foods families have leaned on for centuries.' },
      { tag: 'Community', date: 'Autumn', author: 'Marie', img: IMG.basket,
        title: 'Closer than a courier',
        desc: 'What changes when your seasonal box is handed to you by a neighbour, instead of left at the door.' },
      { tag: 'Season',    date: 'Winter', author: 'Marie', img: IMG.tea,
        title: 'A cup, and ten quiet minutes',
        desc: 'On sencha, slowness, and quietly making space for self-care inside an otherwise ordinary day.' }
    ],

    /* Free Membership benefits */
    benefits: [
      'Gentle week card',
      'Members-only wellness blog',
      'Exclusive event invitations',
      'Seasonal updates',
      'Healthy lifestyle resources',
      'Community discussions',
      'Future premium content',
      'Early access to new experiences'
    ],

  };

  /* Instagram Manager — live data from Google Sheet via Apps Script */
  var INSTA_URL = 'https://script.google.com/macros/s/AKfycbxQ95InPEpN6E2PkeNLys05oC0qZqY2xATbYApKNB34GXi1d3iGduQGp-erQq0Ch6qx/exec';

  /* Philosophy (About) section — live data from Google Sheet via Apps Script */
  var PHILOSOPHY_URL = 'https://script.google.com/macros/s/AKfycbxX4_aD3zgqmYyOl10IjguluG5Y0w5Z2yG3bXoxQxregAUpbwFvnBv8cInbEJYkxTduBQ/exec';
  function set(id, html) { var n = document.getElementById(id); if (n) n.innerHTML = html; }
  function esc(s){ return String(s); }

  /* ---------- renderers ---------- */
  function renderRituals() {
    var h = DATA.rituals.map(function (r) {
      var meals = r.items.map(function (it, i) {
        var cls = ['breakfast', 'lunch', 'dinner'][i] || 'breakfast';
        return '<div><div class="meal-label ' + cls + '">' + it[0] + '</div>' +
               '<div class="meal-text">' + it[1] + '</div></div>';
      }).join('');
      return '<div class="value-card">' +
        '<div class="value-top">' +
          '<div class="value-letter" style="background:' + r.color + '">' + r.day.charAt(0) + '</div>' +
          '<div class="value-name">' + r.name + '</div>' +
        '</div>' +
        '<div class="value-meals">' + meals + '</div>' +
      '</div>';
    }).join('');
    set('valuesGrid', h);
  }

  function renderExperiences() {
    var h = DATA.experiences.map(function (f) {
      return '<div class="food-card">' +
        '<div class="food-bg"><div class="img-inner">' +
          '<div class="img-fallback" style="background:linear-gradient(135deg,#355E3B,#22361f)"></div>' +
          '<img class="img-real" src="' + U(f.img, 800) + '" alt="' + f.name + '" loading="lazy" onerror="this.style.opacity=0">' +
        '</div></div>' +
        '<div class="food-overlay"></div>' +
        '<div class="food-tag">' + f.tag + '</div>' +
        '<div class="food-info">' +
          '<div class="food-name">' + f.name + '</div>' +
          '<div class="food-desc">' + f.desc + '</div>' +
        '</div>' +
      '</div>';
    }).join('');
    set('foodsGrid', h);
  }

  function renderCommunity() {
    var h = DATA.community.map(function (c) {
      return '<div class="community-card">' +
        '<div class="community-ic">' + c.icon + '</div>' +
        '<div class="community-sub">' + c.sub + '</div>' +
        '<div class="community-title">' + c.title + '</div>' +
        '<div class="community-desc">' + c.desc + '</div>' +
      '</div>';
    }).join('');
    set('communityGrid', h);
  }

  function renderJournal() {
    var h = DATA.journal.map(function (j) {
      return '<a class="journal-card" href="#journal">' +
        '<div class="journal-media">' +
          '<div class="img-inner">' +
            '<div class="img-fallback" style="background:linear-gradient(135deg,#7AA66C,#355E3B)"></div>' +
            '<img class="img-real" src="' + U(j.img, 700) + '" alt="' + j.title + '" loading="lazy" onerror="this.style.opacity=0">' +
          '</div>' +
          '<div class="journal-tag">' + j.tag + '</div>' +
        '</div>' +
        '<div class="journal-body">' +
          '<div class="journal-meta"><span class="journal-date">' + j.date + '</span>' +
            '<span class="journal-dot"></span><span class="journal-author">' + j.author + '</span></div>' +
          '<div class="journal-title">' + j.title + '</div>' +
          '<div class="journal-desc">' + j.desc + '</div>' +
        '</div>' +
      '</a>';
    }).join('');
    set('journalGrid', h);
  }

  function renderBenefits() {
    var h = DATA.benefits.map(function (b) {
      return '<div class="benefit-card"><span class="benefit-tick">✓</span><span class="benefit-text">' + b + '</span></div>';
    }).join('');
    set('benefitsGrid', h);
  }

  function instaCardHtml_(p) {
    var img = p['Image URL'] || '';
    var caption = esc(p['Caption'] || '');
    var date = esc(p['Date'] || '');
    var postUrl = p['Post URL'] || 'https://www.instagram.com/go_veg_japan/';
    return '<a class="insta-card" href="' + postUrl + '" target="_blank" rel="noopener">' +
      '<div class="insta-media">' +
        '<div class="img-inner">' +
          '<div class="img-fallback" style="background:linear-gradient(135deg,#7AA66C,#355E3B)"></div>' +
          (img ? '<img class="img-real" src="' + img + '" alt="Go Veg Japan on Instagram" loading="lazy" onerror="this.style.opacity=0">' : '') +
        '</div>' +
        '<div class="insta-ic">' + ic('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="3.4"/><circle cx="17.2" cy="6.8" r="1"/>') + '</div>' +
      '</div>' +
      '<div class="insta-body">' +
        '<div class="insta-caption">' + caption + '</div>' +
        '<div class="insta-meta"><span>' + date + '</span></div>' +
      '</div>' +
    '</a>';
  }

  function renderInstaGlimpses() {
    var grid = document.getElementById('instaGrid');
    if (!grid) return;

    fetch(INSTA_URL + '?action=data')
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data.result !== 'success') throw new Error(data.message || 'Unknown error');
        var rows = data.rows || [];
        grid.classList.remove('is-loading');
        if (!rows.length) {
          grid.innerHTML = '<p style="color:#9aa392;font-size:14px">New glimpses are on the way — check back soon.</p>';
          return;
        }
        set('instaGrid', rows.map(instaCardHtml_).join(''));
      })
      .catch(function (err) {
        console.warn('Could not load Instagram glimpses:', err);
        grid.classList.remove('is-loading');
        grid.innerHTML = '<p style="color:#9aa392;font-size:14px">Could not load glimpses right now — check back soon.</p>';
      });
  }

  function renderPhilosophy() {
    fetch(PHILOSOPHY_URL + '?action=data')
      .then(function (res) { return res.json(); })
      .then(function (res) {
        if (res.result !== 'success') throw new Error(res.message || 'Unknown error');
        var d = res.data || {};
        if (!d['Heading']) return; // s

        var img = document.getElementById('aboutImg');
        if (img && d['Image URL']) img.src = d['Image URL'];

        set('aboutEyebrow', esc(d['Eyebrow'] || 'Our Philosophy'));
        set('aboutHeading', esc(d['Heading']));
        set('aboutQuoteText', esc(d['Quote Text'] || ''));
        set('aboutQuoteSig', esc(d['Quote Sign'] || ''));
        set('aboutP1', esc(d['Paragraph 1'] || ''));
        set('aboutP2', esc(d['Paragraph 2'] || ''));

        var tags = ['Tag 1', 'Tag 2', 'Tag 3', 'Tag 4', 'Tag 5']
          .map(function (k) { return d[k]; })
          .filter(function (t) { return t && t.trim(); });
        if (tags.length) {
          set('aboutTags', tags.map(function (t) {
            return '<span class="tag-pill">' + esc(t) + '</span>';
          }).join(''));
        }
      })
      .catch(function (err) {
        console.warn('Could not load Philosophy content:', err);
      });
  }

  function renderAll() {
    renderRituals(); renderExperiences(); renderCommunity(); renderJournal();
    renderBenefits(); renderInstaGlimpses(); renderPhilosophy();
  }

  /* ---------- petals ---------- */
  function buildPetals() {
    var box = document.getElementById('petalContainer');
    if (!box) return;
    var colors = ['#A8C686', '#7AA66C', '#F8D7DA', '#D8A74E'];
    var n = window.innerWidth < 640 ? 9 : 16;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < n; i++) {
      var p = document.createElement('div');
      p.className = 'petal';
      var s = 8 + Math.random() * 14;
      p.style.width = s + 'px';
      p.style.height = s + 'px';
      p.style.left = (Math.random() * 100) + '%';
      p.style.background = colors[i % colors.length];
      p.style.opacity = (0.35 + Math.random() * 0.4).toFixed(2);
      p.style.animationDuration = (11 + Math.random() * 12) + 's';
      p.style.animationDelay = (-Math.random() * 16) + 's';
      frag.appendChild(p);
    }
    box.appendChild(frag);
  }

  /* ---------- smooth scroll (Lenis if present) ---------- */
  var lenis = null;
  function initLenis() {
    if (typeof window.Lenis !== 'function') return;
    try {
      lenis = new window.Lenis({ duration: 1.1, smoothWheel: true });
      function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
      requestAnimationFrame(raf);
      if (window.gsap && window.ScrollTrigger) {
        lenis.on('scroll', window.ScrollTrigger.update);
      }
    } catch (e) { lenis = null; }
  }
  function scrollToId(id) {
    var t = document.getElementById(id);
    if (!t) return;
    if (lenis) { lenis.scrollTo(t, { offset: -10 }); }
    else {
      var y = t.getBoundingClientRect().top + window.pageYOffset - 6;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }
  function initScrollTo() {
    document.querySelectorAll('[data-scroll-to]').forEach(function (b) {
      b.addEventListener('click', function () { scrollToId(b.getAttribute('data-scroll-to')); });
    });
    var brand = document.getElementById('navBrand');
    if (brand) brand.addEventListener('click', function () {
      if (lenis) lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- nav scrolled state ---------- */
  function initNav() {
    var nav = document.getElementById('nav');
    if (!nav) return;
    if (document.querySelector('.hero')) nav.classList.add('nav-home');
    function upd() { nav.classList.toggle('is-scrolled', window.pageYOffset > 40); }
    upd();
    window.addEventListener('scroll', upd, { passive: true });

    function updCut() {
      var firstLink = nav.querySelector('.nav-right .nav-link');
      if (!firstLink) return;
      var navRect = nav.getBoundingClientRect();
      var linkRect = firstLink.getBoundingClientRect();
      var x = Math.max(0, linkRect.left - navRect.left - 44);
      nav.style.setProperty('--cut-top', (x + 30) + 'px');
      nav.style.setProperty('--cut-bottom', x + 'px');
    }
    updCut();
    window.addEventListener('resize', updCut);
  }

  /* ---------- mobile hamburger menu ---------- */
  function initMobileMenu() {
    var btn = document.getElementById('hamburgerBtn');
    var navRight = document.getElementById('navRight');
    var overlay = document.getElementById('navOverlay');
    if (!btn || !navRight || !overlay) return;

    var MOBILE_BREAKPOINT = 1024;
    var lastFocused = null;

    function focusableItems() {
      return navRight.querySelectorAll('a, button');
    }

    function openMenu() {
      navRight.classList.add('is-open');
      overlay.classList.add('is-open');
      btn.classList.add('is-active');
      btn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('nav-locked');
      lastFocused = document.activeElement;
      var items = focusableItems();
      if (items.length) items[0].focus();
    }

    function closeMenu(returnFocus) {
      navRight.classList.remove('is-open');
      overlay.classList.remove('is-open');
      btn.classList.remove('is-active');
      btn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-locked');
      if (returnFocus !== false) {
        (lastFocused || btn).focus();
      }
    }

    function isOpen() { return navRight.classList.contains('is-open'); }

    btn.addEventListener('click', function () {
      if (isOpen()) closeMenu(); else openMenu();
    });

    overlay.addEventListener('click', function () { closeMenu(false); });

    /* Close automatically after a nav link is selected */
    focusableItems().forEach(function (el) {
      el.addEventListener('click', function () {
        if (window.innerWidth < MOBILE_BREAKPOINT && isOpen()) closeMenu(false);
      });
    });

    /* Keyboard support: Escape closes, Tab is trapped inside the open menu */
    document.addEventListener('keydown', function (e) {
      if (!isOpen()) return;
      if (e.key === 'Escape' || e.key === 'Esc') {
        closeMenu();
        return;
      }
      if (e.key === 'Tab') {
        var items = Array.prototype.slice.call(focusableItems());
        if (!items.length) return;
        var first = items[0];
        var last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    /* If the viewport grows past the mobile breakpoint while open, reset state */
    window.addEventListener('resize', function () {
      if (window.innerWidth >= MOBILE_BREAKPOINT && isOpen()) closeMenu(false);
    });
  }

  /* ---------- magnetic buttons ---------- */
  function initMagnetic() {
    if (window.matchMedia && window.matchMedia('(pointer:coarse)').matches) return;
    document.querySelectorAll('[data-magnetic]').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        el.style.transform = 'translate(' + x * 0.28 + 'px,' + y * 0.4 + 'px)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = 'translate(0,0)'; });
    });
  }

  /* ---------- membership: unlock + celebration (single Wellness Card) ---------- */
  var MEMBER_KEY = 'gvj_member';        // presence of this key = card submitted, everything unlocked
  var PROFILE_KEY = 'gvj_member_profile'; // JSON string of the wellness card fields

  function unlockAllContent() {
    document.body.classList.add('is-member');
    document.querySelectorAll('.locked-section').forEach(function (sec) {
      sec.classList.add('is-unlocked');
    });
  }

  function showMemberToast() {
    var t = document.createElement('div');
    t.className = 'member-toast';
    t.innerHTML = '<span class="member-toast-emoji">🎉</span><span>You\'re a Member! Everything is unlocked — explore the full website now.</span>';
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('is-shown'); });
    setTimeout(function () { t.classList.remove('is-shown'); setTimeout(function () { t.remove(); }, 500); }, 4200);
  }

  function scrollToTopAfterCelebration() {
    setTimeout(function () {
      if (lenis) { lenis.scrollTo(0, { duration: 1.4 }); }
      else { window.scrollTo({ top: 0, behavior: 'smooth' }); }
      /* second confetti burst once we land back at the top */
      setTimeout(function () { burstConfetti(); }, 1300);
    }, 900); /* small delay so the first confetti burst is fully seen at the form before scrolling */
  }

  function burstConfetti() {
    var layer = document.createElement('div');
    layer.className = 'confetti-layer';
    document.body.appendChild(layer);
    var colors = ['#7AA66C', '#D8A74E', '#A8C686', '#F8D7DA', '#355E3B', '#C46B6B'];
    var n = window.innerWidth < 640 ? 46 : 90;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < n; i++) {
      var p = document.createElement('div');
      p.className = 'confetti-piece';
      var size = 6 + Math.random() * 7;
      var fromCenter = 50 + (Math.random() * 60 - 30);
      p.style.left = fromCenter + '%';
      p.style.width = size + 'px';
      p.style.height = (size * (Math.random() > 0.5 ? 1.6 : 1)) + 'px';
      p.style.background = colors[i % colors.length];
      p.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      p.style.setProperty('--dx', (Math.random() * 220 - 110) + 'px');
      p.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
      p.style.animationDuration = (3.6 + Math.random() * 1.4) + 's';
      p.style.animationDelay = (Math.random() * 0.25) + 's';
      frag.appendChild(p);
    }
    layer.appendChild(frag);
    setTimeout(function () { layer.remove(); }, 5400);
  }

  function celebrateMembership() {
    unlockAllContent();
    burstConfetti();
    showMemberToast();
    scrollToTopAfterCelebration();
  }

  function restoreMembershipState() {
    var isMember = false;
    try { isMember = localStorage.getItem(MEMBER_KEY) === '1'; } catch (e) {}
    if (isMember) {
      unlockAllContent();
      var teaser = document.getElementById('wellnessTeaser');
      var card = document.getElementById('wellnessCard');
      if (teaser) teaser.classList.add('is-hidden');
      if (card) { card.classList.add('is-open'); card.classList.add('is-submitted'); }
    }
  }

  /* ---------- wellness card (single step, inline in membership section) ---------- */
  function initWellnessCard() {
    var form = document.getElementById('wellnessForm');
    var card = document.getElementById('wellnessCard');
    var teaser = document.getElementById('wellnessTeaser');
    var teaserBtn = document.getElementById('wellnessTeaserBtn');
    var collapseBtn = document.getElementById('wellnessCardCollapse');

    function expandCard() {
      if (teaser) teaser.classList.add('is-hidden');
      if (card) card.classList.add('is-open');
    }
    function collapseCard() {
      if (card) card.classList.remove('is-open');
      if (teaser) teaser.classList.remove('is-hidden');
    }

    if (teaserBtn) teaserBtn.addEventListener('click', expandCard);
    if (collapseBtn) collapseBtn.addEventListener('click', collapseCard);

    var dietSelect = document.getElementById('wcDiet');
    var dietOther = document.getElementById('wcDietOther');
    if (dietSelect && dietOther) {
      dietSelect.addEventListener('change', function () {
        if (dietSelect.value === 'Other') {
          dietOther.style.display = '';
          dietOther.setAttribute('required', 'required');
        } else {
          dietOther.style.display = 'none';
          dietOther.removeAttribute('required');
          dietOther.value = '';
        }
      });
    }

    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var healthConsent = document.getElementById('wcHealthConsent');
      var healthField = document.getElementById('wcHealth');
      var phoneCode = document.getElementById('wcPhoneCode');
      var phoneNumber = document.getElementById('wcPhone');

      // Health status and medical-care-helpfulness are only stored if the explicit consent checkbox is ticked.
      var profileData = {
        email: document.getElementById('wcEmail').value || '',
        phone: (phoneNumber && phoneNumber.value) ? ((phoneCode && phoneCode.value ? phoneCode.value + ' ' : '') + phoneNumber.value) : '',
        region: document.getElementById('wcRegion').value || '',
        ageRange: document.getElementById('wcAge').value || '',
        gender: document.getElementById('wcGender').value || '',
        livingSituation: document.getElementById('wcLiving').value || '',
        dietaryPreference: document.getElementById('wcDiet').value === 'Other'
          ? ('Other: ' + (document.getElementById('wcDietOther').value || ''))
          : (document.getElementById('wcDiet').value || ''),
        healthStatus: (healthConsent && healthConsent.checked) ? (healthField.value || '') : '',
        healthConsentGiven: !!(healthConsent && healthConsent.checked),
        submittedAt: new Date().toISOString()
      };

      try {
        localStorage.setItem(MEMBER_KEY, '1');
        localStorage.setItem(PROFILE_KEY, JSON.stringify(profileData));
      } catch (err) {}

      // Send to Google Sheet (Wellness Card members) — fire and forget,
      // does not block the on-page success animation below.
      var WELLNESS_SHEET_URL = 'https://script.google.com/macros/s/AKfycbxNAx7al0zVG8WglnE7qGEwBtAYnE9-YSf2UWr1kZugTYb-p4gMbZuGNPPHZU99dC9C/exec';
      try {
        fetch(WELLNESS_SHEET_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            email: profileData.email,
            phoneCode: phoneCode ? phoneCode.value : '',
            phoneNumber: phoneNumber ? phoneNumber.value : '',
            region: profileData.region,
            place: profileData.place,
            age: profileData.ageRange,
            gender: profileData.gender,
            living: profileData.livingSituation,
            diet: profileData.dietaryPreference,
            health: profileData.healthStatus,
            healthConsent: profileData.healthConsentGiven ? 'Yes' : 'No'
          })
        }).catch(function (err) { console.warn('Wellness Card sheet sync failed:', err); });
      } catch (err) {}

      if (card) card.classList.add('is-submitted');
      celebrateMembership();
    });
  }

  /* ---------- reveal + parallax + hero intro ---------- */
  var heroPlay = function () {
    document.querySelectorAll('.hero-elem').forEach(function (el) { el.style.opacity = 1; el.style.transform = 'none'; });
  };

  function gatherReveals() {
    var list = [];
    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      if (el.hasAttribute('data-reveal-group')) return; // handled via children
      list.push(el);
    });
    document.querySelectorAll('[data-reveal-group]').forEach(function (g) {
      Array.prototype.slice.call(g.children).forEach(function (c) { list.push(c); });
    });
    return list;
  }

  function initReveal() {
    var items = gatherReveals();
    var hasGsap = window.gsap && window.ScrollTrigger;

    if (hasGsap) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      items.forEach(function (el) { window.gsap.set(el, { opacity: 0, y: 44 }); });
      items.forEach(function (el) {
        window.ScrollTrigger.create({
          trigger: el, start: 'top 88%', once: true,
          onEnter: function () { window.gsap.to(el, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }); }
        });
      });

      /* hero intro timeline (played after preloader) */
      var he = document.querySelectorAll('.hero-elem');
      window.gsap.set(he, { opacity: 0, y: 50 });
      heroPlay = function () {
        window.gsap.to(he, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.12 });
      };

      initParallax();
    } else {
      /* IntersectionObserver fallback */
      items.forEach(function (el) { el.classList.add('gsap-hidden'); });
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) {
              en.target.style.transition = 'opacity .9s ease, transform .9s ease';
              en.target.classList.remove('gsap-hidden');
              en.target.style.opacity = 1; en.target.style.transform = 'none';
              io.unobserve(en.target);
            }
          });
        }, { threshold: 0.12 });
        items.forEach(function (el) { io.observe(el); });
      } else {
        items.forEach(function (el) { el.classList.remove('gsap-hidden'); });
      }
    }
  }

  function initParallax() {
    if (!(window.gsap && window.ScrollTrigger)) return;
    document.querySelectorAll('[data-parallax]').forEach(function (el) {
      var speed = parseFloat(el.getAttribute('data-speed') || '0.15');
      window.gsap.to(el, {
        yPercent: -speed * 100,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
  }

  /* ---------- preloader ---------- */
  function runPreloader() {
    var pre = document.getElementById('preloader');
    var fill = document.getElementById('preloaderFill');
    var pct = document.getElementById('preloaderPct');
    var v = 0;
    function finish() {
      heroPlay();
      if (window.ScrollTrigger) { try { window.ScrollTrigger.refresh(); } catch (e) {} }
      if (!pre) return;
      pre.classList.add('is-loaded');
      setTimeout(function () { pre.classList.add('is-removed'); }, 950);
    }

    /* show the full animated preloader only once per browser session */
    var alreadyShown = false;
    try { alreadyShown = sessionStorage.getItem('gvjPreloaderShown') === '1'; } catch (e) {}

    if (alreadyShown) {
      if (pre) { pre.classList.add('is-loaded', 'is-removed'); }
      finish();
      return;
    }
    try { sessionStorage.setItem('gvjPreloaderShown', '1'); } catch (e) {}

    if (!pre || !fill) { finish(); return; }
    var t = setInterval(function () {
      v += Math.max(1, Math.round((100 - v) * 0.08)) + Math.random() * 2;
      if (v >= 100) { v = 100; clearInterval(t); }
      fill.style.height = v + '%';
      if (pct) pct.textContent = Math.floor(v);
      if (v >= 100) { setTimeout(finish, 360); }
    }, 90);
    /* safety: never get stuck */
    setTimeout(function () { if (pre && !pre.classList.contains('is-loaded')) { clearInterval(t); finish(); } }, 6000);
  }

  /* ---------- contact modal ---------- */
  function initContactModal() {
    var openBtn = document.getElementById('footerContactBtn');
    var backdrop = document.getElementById('contactModalBackdrop');
    var modal = document.getElementById('contactModal');
    var closeBtn = document.getElementById('contactModalClose');
    var form = document.getElementById('contactForm');
    if (!openBtn || !backdrop || !modal || !form) return;

    function openModal() {
      backdrop.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      backdrop.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    openBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);

    /* close when clicking the dark backdrop, but not when clicking inside the card */
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && backdrop.classList.contains('is-open')) closeModal();
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var statusEl = document.getElementById('contactFormStatus');
      var mailto = form.getAttribute('data-mailto') || '';

      var name = document.getElementById('contactName').value.trim();
      var email = document.getElementById('contactEmail').value.trim();
      var message = document.getElementById('contactMessage').value.trim();

      if (!name || !email || !message) {
        statusEl.style.color = '#b23b3b';
        statusEl.textContent = 'Please fill in all fields.';
        return;
      }

      var subject = encodeURIComponent('Website enquiry from ' + name);
      var body = encodeURIComponent(
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n\n' +
        message
      );

      statusEl.style.color = 'var(--green-deep)';
      statusEl.textContent = "Opening your email app…";

      window.location.href = 'mailto:' + mailto + '?subject=' + subject + '&body=' + body;

      setTimeout(function () {
        form.reset();
        statusEl.textContent = '';
        closeModal();
      }, 1200);
    });
  }

  /* ---------- boot ---------- */
  function init() {
    renderAll();
    restoreMembershipState();
    initLenis();
    buildPetals();
    initNav();
    initMobileMenu();
    initScrollTo();
    initMagnetic();
    initWellnessCard();
    initContactModal();
    initReveal();
    runPreloader();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();