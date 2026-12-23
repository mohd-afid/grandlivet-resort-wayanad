const header = document.querySelector('#header');
const menu = document.querySelector('.menu-toggle');
const navLinks = [...document.querySelectorAll('#navigation a')];
const sections = navLinks.map(link => document.querySelector(link.hash));

function updateHeader() {
  header.classList.toggle('solid', window.scrollY > 60);
  const current = sections.findIndex(section => {
    const rect = section.getBoundingClientRect();
    const threshold = header.offsetHeight + 60;
    return rect.top <= threshold && rect.bottom > threshold;
  });
  navLinks.forEach((link, i) => {
    if (current === i) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function showMenu(open) {
  header.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('resize', () => {
  if (window.innerWidth > 767) showMenu(false);
  updateHeader();
});
menu.addEventListener('click', () => showMenu(!header.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) showMenu(false);
});
document.querySelector('#year').textContent = new Date().getFullYear();

const intro = document.querySelector('#intro-video');
const introToggle = document.querySelector('.intro-toggle');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const portraitIntro = matchMedia(intro.querySelector('source').media);
let wantsPlayback = !reducedMotion.matches;
let introVisible = true;

function showPlaybackState() {
  const playing = !intro.paused;
  introToggle.classList.toggle('playing', playing);
  introToggle.setAttribute('aria-label', playing ? 'Pause background video' : 'Play background video');
}

function updateIntro() {
  intro.autoplay = wantsPlayback && introVisible;
  if (intro.autoplay) {
    // A browser in low-power mode may require a tap on the play button.
    intro.play().catch(showPlaybackState);
  } else {
    intro.pause();
  }
}

intro.addEventListener('playing', () => intro.classList.add('ready'));
intro.addEventListener('play', showPlaybackState);
intro.addEventListener('pause', showPlaybackState);
introToggle.addEventListener('click', () => {
  wantsPlayback = intro.paused;
  updateIntro();
});
reducedMotion.addEventListener('change', () => {
  wantsPlayback = !reducedMotion.matches;
  updateIntro();
});
portraitIntro.addEventListener('change', () => {
  // Video sources are selected at load time, including after a phone rotation.
  intro.classList.remove('ready');
  intro.load();
  updateIntro();
});
new IntersectionObserver(([entry]) => {
  introVisible = entry.isIntersecting;
  updateIntro();
}).observe(intro);
introToggle.hidden = false;
if (intro.readyState >= 2) intro.classList.add('ready');
updateIntro();
showPlaybackState();

const packages = {
  loft: {
    title: 'Thalir Bamboo Loft',
    imageFolder: 'thalir-bamboo-loft',
    description: 'South India’s first fully handcrafted bamboo villa, exclusively for couples. A curved bamboo roof shelters a private veranda, an outdoor bathtub and a hammock among the palms.',
    rate: '₹16,000 for one night',
    features: ['Accommodation for two adults', 'Buffet breakfast and dinner', 'All taxes included'],
    note: '₹16,000 for one night for a couple, including breakfast, dinner and all taxes.',
    images: ['bamboo-grove', 'bamboo-loft', 'loft-veranda', 'loft-interior', 'balcony-bath', 'loft-bedroom', 'loft-lounge', 'loft-suite', 'bamboo-bathroom', 'forest-bath', 'bamboo-basin', 'loft-shower', 'loft-entrance', 'thatched-roof'],
  },
  villa: {
    title: 'Premium Studio Villa',
    imageFolder: 'premium-studio-villa',
    description: 'One of four private villas set along the hillside. Step out onto your own balcony for a quiet morning overlooking the mountains.',
    rate: 'Included in your stay',
    features: ['King-size bed and air conditioning', 'Private mountain-view balcony', 'Complimentary buffet breakfast'],
    note: 'Includes a private balcony and buffet breakfast. Contact us for villa rates.',
    images: ['studio-villa', 'villa-bed', 'studio-balcony', 'villa-view', 'studio-garden', 'studio-bed', 'villa-room', 'villa-bathroom', 'hillside-villa'],
  },
  suite: {
    title: 'Premium Suite Room',
    imageFolder: 'premium-suite-room',
    description: 'Each of the four suites has a king-size bed and full-height glass doors opening onto a private balcony with views of the forest and mountains.',
    rate: 'Included in your stay',
    features: ['Premium air-conditioned room', 'Private mountain-view balcony', 'Complimentary buffet breakfast'],
    note: 'Includes a private balcony and buffet breakfast. Contact us for suite rates.',
    images: ['suite-room', 'suite-balcony', 'suite-bed', 'suite-view', 'suite-bath', 'suite-exterior', 'suite-bathroom', 'suite-hall'],
  },
  offer: {
    title: 'Premium A/C room offer',
    note: '₹5,000 for two adults and one child or up to three adults. Buffet breakfast and GST included.',
  },
};

const captions = {
  'restaurant': 'GrandLivet restaurant', 'forest-hammock': 'Forest hammock at dusk',
  'carrom': 'A game of carrom', 'hillside': 'The resort hillside', 'welcome-drink': 'Welcome drink',
  'loft-veranda': 'The veranda at Thalir', 'balcony-bath': 'Thalir’s outdoor bath',
  'infinity-pool': 'The infinity pool', 'spa': 'Spa room at GrandLivet', 'mountain-view': 'The hills of Wayanad',
  'grandlivet': 'A tour of GrandLivet Resort', 'thalir': 'Inside Thalir Bamboo Loft',
  'monsoon': 'Monsoon in Wayanad',
};
const videos = ['grandlivet', 'thalir', 'monsoon'];
const gallery = [...packages.loft.images, 'thalir', 'infinity-pool', 'spa', 'hillside', ...packages.villa.images,
  'grandlivet', ...packages.suite.images, 'restaurant', 'carrom', 'welcome-drink', 'forest-hammock', 'mountain-view', 'monsoon'];

function setPhoto(img, key) {
  const room = Object.values(packages).find(room => room.images?.includes(key));
  const folder = room?.imageFolder ?? 'common';
  const ext = key === 'spa' ? 'png' : 'webp';
  img.src = `assets/images/${folder}/${key}.${ext}`;
  img.alt = captions[key] ?? room?.title ?? 'GrandLivet Resort';
}

const roomDialog = document.querySelector('.room-dialog');
const lightbox = document.querySelector('.lightbox');
const booking = document.querySelector('.booking');

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.matches('.viewer')) dialog.close();
  });
});

// Room photo strips and the full-screen viewer use the same navigation.
function createCarousel(dialog, render) {
  let items = [];
  let index = 0;
  function move(step) {
    index = (index + step + items.length) % items.length;
    render(items[index], (index + 1) + ' / ' + items.length);
  }
  dialog.querySelector('.prev').addEventListener('click', () => move(-1));
  dialog.querySelector('.next').addEventListener('click', () => move(1));
  dialog.addEventListener('keydown', event => {
    if (event.target.matches('video')) return;
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  });
  let touch;
  dialog.addEventListener('touchstart', event => {
    touch = event.touches.length === 1 && event.target.matches('img') ? event.touches[0] : null;
  }, { passive: true });
  dialog.addEventListener('touchend', event => {
    if (!touch) return;
    const dx = event.changedTouches[0].clientX - touch.clientX;
    const dy = event.changedTouches[0].clientY - touch.clientY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx > 0 ? -1 : 1);
    touch = null;
  });
  return {
    open(list, item = list[0]) {
      items = list;
      index = items.indexOf(item);
      dialog.showModal();
      move(0);
      dialog.scrollTop = 0;
    },
    expand() { viewer.open(items, items[index]); },
  };
}

const fullPhoto = lightbox.querySelector('img');
const video = lightbox.querySelector('video');
function stopVideo() {
  if (!video.hasAttribute('src')) return;
  video.pause();
  video.removeAttribute('src');
  video.load();
}
lightbox.addEventListener('close', stopVideo);
const viewer = createCarousel(lightbox, (key, count) => {
  const isFilm = videos.includes(key);
  stopVideo();
  fullPhoto.hidden = isFilm;
  video.hidden = !isFilm;
  if (isFilm) {
    video.src = 'assets/videos/' + key + '.mp4';
    video.play().catch(() => { }); // Native controls remain available if autoplay is blocked.
  } else {
    setPhoto(fullPhoto, key);
  }
  const caption = isFilm ? captions[key] : fullPhoto.alt;
  lightbox.querySelector('figcaption').textContent = caption + '  ·  ' + count;
});

document.querySelectorAll('[data-media]').forEach(button => {
  button.addEventListener('click', () => viewer.open(gallery, button.dataset.media));
});
const roomPhotos = createCarousel(roomDialog, (key, count) => {
  setPhoto(roomDialog.querySelector('.room-photo img'), key);
  roomDialog.querySelector('.photo-controls span').textContent = count;
});
roomDialog.querySelector('.room-photo').addEventListener('click', () => roomPhotos.expand());

function openRoom(key) {
  const room = packages[key];
  roomDialog.querySelector('h2').textContent = room.title;
  roomDialog.querySelector('.room-description').textContent = room.description;
  roomDialog.querySelector('h3').textContent = room.rate;
  roomDialog.querySelector('ul').replaceChildren(...room.features.map(text => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  }));
  roomDialog.querySelector('[data-reserve]').dataset.reserve = key;
  roomPhotos.open(room.images);
}

document.querySelectorAll('[data-stay]').forEach(button => {
  button.addEventListener('click', () => openRoom(button.dataset.stay));
});
const panels = document.querySelectorAll('.stay');
panels.forEach(panel => {
  const expand = () => panels.forEach(item => item.classList.toggle('active', item === panel));
  panel.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') expand();
  });
  panel.addEventListener('focus', expand);
});

// A reservation request is confirmed by the resort after the guest sends it.
const form = document.querySelector('#enquiry');
const { stay, guests, arrival, departure } = form.elements;
const indiaDate = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
});
const stayDate = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric',
});

function updateStay() {
  form.querySelector('.rate-note').textContent = packages[stay.value].note;
  guests.disabled = stay.value === 'loft';
  if (guests.disabled) guests.selectedIndex = 0;
}

function updateDates() {
  const today = Object.fromEntries(indiaDate.formatToParts(new Date()).map(({ type, value }) => [type, value]));
  arrival.min = [today.year, today.month, today.day].join('-');
  const firstNight = arrival.value >= arrival.min ? arrival.value : arrival.min;
  const nextDay = new Date(firstNight + 'T00:00:00Z');
  nextDay.setUTCDate(nextDay.getUTCDate() + 1);
  departure.min = nextDay.toISOString().slice(0, 10);
  if (arrival.value && departure.value < departure.min) departure.value = departure.min;
}

document.querySelectorAll('[data-reserve]').forEach(button => {
  button.addEventListener('click', () => {
    if (roomDialog.open) roomDialog.close();
    stay.value = button.dataset.reserve || 'loft';
    updateStay();
    updateDates();
    booking.showModal();
    booking.scrollTop = 0;
  });
});
function enquiryLink(channel) {
  const choice = packages[stay.value];
  const message = [
    'Hello GrandLivet Resort, I would like to enquire about the ' + choice.title + '.',
    'Check-in: ' + stayDate.format(arrival.valueAsDate),
    'Check-out: ' + stayDate.format(departure.valueAsDate),
    'Guests: ' + guests.value,
    'Could you please confirm availability and the total price?'
  ].join('\n');
  const content = encodeURIComponent(message);
  if (channel === 'email') {
    return 'mailto:grandlivetresorts@gmail.com?subject=GrandLivet%20reservation%20enquiry&body=' + content;
  }
  return 'https://wa.me/918281968888?text=' + content;
}

stay.addEventListener('change', updateStay);
arrival.addEventListener('change', updateDates);
form.addEventListener('submit', event => {
  event.preventDefault();
  updateDates();
  if (!form.reportValidity()) return;
  const channel = event.submitter?.value;
  const link = enquiryLink(channel);
  if (channel === 'email') window.location.href = link;
  else window.open(link, '_blank', 'noopener');
});
