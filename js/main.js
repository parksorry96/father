document.addEventListener('DOMContentLoaded', () => {
  initHero();
  initTimeline();
  initGallery();
  initLetters();
  initGuestbook();
  initBGM();
  initAnimations();
});

/* =======================
   Task 2: Hero Section
   ======================= */
function initHero() {
  const hero = document.querySelector('.hero');
  const profileImg = document.querySelector('.hero__profile-img');
  const subtitle = document.querySelector('.hero__subtitle');
  const titleEl = document.querySelector('.hero__title');
  const description = document.querySelector('.hero__description');
  const arrow = document.querySelector('.hero__arrow');

  // Set background image
  hero.style.backgroundImage = "url('" + SITE_DATA.hero.backgroundImage + "')";

  // Set profile image
  profileImg.src = SITE_DATA.hero.profileImage;

  // Set subtitle and description
  subtitle.textContent = SITE_DATA.hero.subtitle;
  description.textContent = SITE_DATA.hero.description;

  // Split title into individual character spans using safe DOM methods
  const titleText = SITE_DATA.hero.title;
  titleEl.textContent = '';
  titleText.split('').forEach(char => {
    if (char === ' ') {
      titleEl.appendChild(document.createTextNode(' '));
    } else {
      const span = document.createElement('span');
      span.className = 'char';
      span.textContent = char;
      titleEl.appendChild(span);
    }
  });

  const chars = titleEl.querySelectorAll('.char');

  // GSAP entrance timeline
  const tl = gsap.timeline({ delay: 0.5 });

  tl.fromTo('.hero__profile',
    { scale: 0.8, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' },
    0
  )
  .fromTo('.hero__subtitle',
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
    0.3
  )
  .to(chars,
    { opacity: 1, duration: 0.05, stagger: 0.05, ease: 'none' },
    0.7
  )
  .fromTo('.hero__description',
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
    0.7 + chars.length * 0.05
  );

  // Scroll arrow bounce animation
  gsap.to(arrow, {
    y: 8,
    duration: 0.8,
    ease: 'power1.inOut',
    yoyo: true,
    repeat: -1
  });

  // Confetti after 1 second
  setTimeout(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.3 },
      colors: ['#e8c4a0', '#d4886b', '#c9a96e', '#f9f5f0']
    });
  }, 1000);
}

/* =========================
   Task 3: Timeline Section
   ========================= */
function initTimeline() {
  const container = document.querySelector('.timeline__line');

  SITE_DATA.timeline.forEach(item => {
    const el = document.createElement('div');
    el.className = 'timeline__item';

    const yearEl = document.createElement('div');
    yearEl.className = 'timeline__year';
    yearEl.textContent = item.year;

    const card = document.createElement('div');
    card.className = 'timeline__card';

    const h3 = document.createElement('h3');
    h3.textContent = item.title;

    const p = document.createElement('p');
    p.textContent = item.description;

    card.appendChild(h3);
    card.appendChild(p);

    if (item.image) {
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.title;
      img.loading = 'lazy';
      card.appendChild(img);
    }

    el.appendChild(yearEl);
    el.appendChild(card);
    container.appendChild(el);
  });
}

/* ===========================
   Task 4: Gallery + Lightbox
   =========================== */
function initGallery() {
  const wrapper = document.querySelector('.gallery__swiper .swiper-wrapper');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox.querySelector('.lightbox__img');
  const closeBtn = lightbox.querySelector('.lightbox__close');

  // Render slides
  SITE_DATA.gallery.forEach(item => {
    const slide = document.createElement('div');
    slide.className = 'swiper-slide';

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt;
    img.loading = 'lazy';

    slide.appendChild(img);
    wrapper.appendChild(slide);
  });

  // Init Swiper
  new Swiper('.gallery__swiper', {
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev'
    }
  });

  // Lightbox: click delegate on wrapper
  wrapper.addEventListener('click', e => {
    const img = e.target.closest('img');
    if (!img) return;
    lightboxImg.src = img.src;
    lightbox.classList.add('active');
  });

  // Close on button click
  closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('active');
  });

  // Close on backdrop click
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) {
      lightbox.classList.remove('active');
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      lightbox.classList.remove('active');
    }
  });
}

/* =================
   Task 5: Letters
   ================= */
function initLetters() {
  const container = document.querySelector('.letters__container');

  SITE_DATA.letters.forEach(item => {
    const letter = document.createElement('div');
    letter.className = 'letter';

    const body = document.createElement('p');
    body.className = 'letter__body';
    body.textContent = item.message;

    const signature = document.createElement('p');
    signature.className = 'letter__signature';
    signature.textContent = '\u2014 ' + item.name + ' \uc62c\ub9bc';

    letter.appendChild(body);
    letter.appendChild(signature);
    container.appendChild(letter);
  });
}

/* ===================
   Task 6: Guestbook
   =================== */
function initGuestbook() {
  const grid = document.querySelector('.guestbook__grid');

  SITE_DATA.guestbook.forEach(item => {
    const card = document.createElement('div');
    card.className = 'guestbook__card';

    const name = document.createElement('p');
    name.className = 'guestbook__card-name';
    name.textContent = item.name;

    const relation = document.createElement('p');
    relation.className = 'guestbook__card-relation';
    relation.textContent = item.relation;

    const message = document.createElement('p');
    message.className = 'guestbook__card-message';
    message.textContent = item.message;

    card.appendChild(name);
    card.appendChild(relation);
    card.appendChild(message);
    grid.appendChild(card);
  });
}

/* ====================
   Task 7: BGM Player
   ==================== */
function initBGM() {
  const audio = document.getElementById('bgmAudio');
  const btn = document.getElementById('bgmBtn');
  const player = document.getElementById('bgmPlayer');
  const volumeSlider = document.getElementById('bgmVolume');

  // Set audio source
  const source = audio.querySelector('source');
  source.src = SITE_DATA.music.src;
  audio.load();

  // Default: paused
  let isPlaying = false;

  // Set initial volume
  audio.volume = parseFloat(volumeSlider.value);

  // Toggle play/pause on button click
  btn.addEventListener('click', () => {
    if (isPlaying) {
      audio.pause();
      isPlaying = false;
      btn.classList.remove('playing');
      player.classList.remove('expanded');
    } else {
      audio.play().catch(() => {});
      isPlaying = true;
      btn.classList.add('playing');
      player.classList.add('expanded');
    }
  });

  // Volume slider
  volumeSlider.addEventListener('input', () => {
    audio.volume = parseFloat(volumeSlider.value);
  });

  // Click outside player closes expanded
  document.addEventListener('click', e => {
    if (!player.contains(e.target)) {
      player.classList.remove('expanded');
    }
  });
}

/* ==========================================
   Task 8: ScrollTrigger Animations + Footer
   ========================================== */
function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // Timeline items: odd (CSS 1-indexed) = 0-indexed even indices
  document.querySelectorAll('.timeline__item').forEach((item, index) => {
    // CSS :nth-child(odd) = index 0, 2, 4... => left side => slide from left (x: -50)
    // CSS :nth-child(even) = index 1, 3, 5... => right side => slide from right (x: 50)
    const isOdd = index % 2 === 0;
    gsap.set(item, { x: isOdd ? -50 : 50, opacity: 0 });
    gsap.to(item, {
      x: 0,
      opacity: 1,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 80%'
      }
    });
  });

  // Letters: alternate rotation
  document.querySelectorAll('.letter').forEach((letter, index) => {
    const rotation = index % 2 === 0 ? 2 : -2;
    gsap.set(letter, { y: 60, rotation: rotation, opacity: 0 });
    gsap.to(letter, {
      y: 0,
      rotation: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: letter,
        start: 'top 85%'
      }
    });
  });

  // Guestbook cards
  gsap.set('.guestbook__card', { y: 30, opacity: 0 });
  gsap.to('.guestbook__card', {
    y: 0,
    opacity: 1,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.guestbook__grid',
      start: 'top 80%'
    }
  });

  // Section titles
  document.querySelectorAll('.section-title').forEach(title => {
    gsap.from(title, {
      opacity: 0,
      y: 20,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: title,
        start: 'top 85%'
      }
    });
  });

  // Gallery swiper
  gsap.from('.gallery__swiper', {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.gallery__swiper',
      start: 'top 80%'
    }
  });
}
