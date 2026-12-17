
const destinations = [
  {
    id: 1,
    name: 'Jukseong Dream Church',
    korean: '죽성드림세트장',
    category: 'coast',
    categoryName: 'Coastal landmark',
    location: 'Jukseong-ri, Gijang-eup, Gijang-gun, Busan',
    image: 'photos/Jukseong dream church.jpg',
    description: 'A distinctive seaside filming set beside the rocky coast of Gijang, known for its church-like structure and ocean backdrop.',
    highlight: 'A memorable coastal photo stop with open sea views.',
    tip: 'Visit in daylight for coastal views. Check local access and weather before travelling.',
    hours: 'Outdoor location. Access and restrictions may vary; check locally before visiting.'
  },
  {
    id: 2,
    name: 'Eulsukdo Park',
    korean: '을숙도공원',
    category: 'nature',
    categoryName: 'Ecological park & wetlands',
    location: '1142-10 Hadan-dong, Saha-gu, Busan, South Korea',
    image: 'photos/Eulsukdo Park.jpg',
    description: 'A large ecological park near the Nakdong River estuary, featuring wetlands, reed fields, migratory bird habitats, open walking and cycling paths, and nature facilities.',
    highlight: 'Wetland scenery, seasonal migratory birdwatching, walking and cycling paths, and the Nakdong Estuary Eco Center.',
    tip: 'Visit during daylight, stay on public paths, and do not enter restricted wildlife conservation areas. From Hadan Station (Busan Metro Line 1), use Exit 3 and transfer to a bus for Eulsukdo (Cultural Center); walk about 10 minutes from the stop.',
    hours: 'The outdoor Eco Park is open year-round, with nighttime entry restricted from 20:00 to 08:00. Admission is free; parking fees apply. The Nakdong Estuary Eco Center generally operates Tuesday–Sunday, 09:00–18:00, and is closed Mondays. Check current notices before visiting.'
  },
  {
    id: 3,
    name: 'Haedong Yonggungsa Temple',
    korean: '해동용궁사',
    category: 'temple',
    categoryName: 'Seaside temple',
    location: '86 Yonggung-gil, Gijang-eup, Gijang-gun, Busan',
    image: 'photos/Headong temple (2).jpg',
    description: 'A well-known Buddhist temple built along the rocky shoreline, offering distinctive sea views and a scenic temple setting.',
    highlight: 'A seaside temple with ocean views, stone steps and coastal scenery.',
    tip: 'Expect steps and crowds at busy times. Wear comfortable shoes and be respectful in worship areas.',
    hours: 'Visitor access and facility hours may change. Check current temple information before visiting.'
  },
  {
    id: 4,
    name: 'Seokbulsa Temple',
    korean: '석불사',
    category: 'temple',
    categoryName: 'Mountain temple',
    location: '143-79 Mandeokgogaegil, Buk-gu, Busan',
    image: 'photos/Seokbulsa temple (2).webp',
    description: 'A mountain temple known for impressive Buddhist figures and reliefs carved into the surrounding rock cliffs.',
    highlight: 'Cliff-carved Buddhist reliefs in a peaceful mountain setting.',
    tip: 'The approach includes a steep uphill walk. Wear comfortable shoes, keep noise low and respect temple etiquette.',
    hours: 'Temple visitor access can vary. Check current information before setting out.'
  },
  {
    id: 5,
    name: 'Sinseondae Cliff',
    korean: '신선대',
    category: 'view',
    categoryName: 'Harbour viewpoint',
    location: 'Sinseon-ro 303beon-gil, Nam-gu, Busan',
    image: 'photos/Sinseondae Cliff.jpg',
    description: 'A harbour-side viewpoint with broad views across Busan Port, nearby islands and the surrounding coastline.',
    highlight: 'A wide harbour panorama and a view of Busan’s maritime landscape.',
    tip: 'Check weather and visibility before visiting. Take care near cliff edges and follow safety signs.',
    hours: 'Outdoor viewpoint. Check local access and safety notices.'
  }
];

// ============================================
// GALLERY PHOTOGRAPHS
// ============================================

const galleryPhotos = [
  {
    src: 'photos/Jukseong dream church.jpg',
    alt: 'Jukseong Dream Church and rocky coastline',
    category: 'coast',
    label: 'Jukseong Dream Church'
  },
  {
    src: 'photos/Jukseong dream church (2).jpg',
    alt: 'Jukseong Dream Church from another angle',
    category: 'coast',
    label: 'Jukseong coast detail'
  },
  {
    src: 'photos/Eulsukdo Park.jpg',
    alt: 'Green wetland scenery at Eulsukdo Park',
    category: 'nature',
    label: 'Eulsukdo Park wetlands'
  },
  {
    src: 'photos/Eulsukdo Park (2).jpg',
    alt: 'Landmark at Eulsukdo Park',
    category: 'nature',
    label: 'Eulsukdo Park landmark'
  },
  {
    src: 'photos/Headong temple (2).jpg',
    alt: 'Haedong Yonggungsa Temple beside the sea',
    category: 'temple',
    label: 'Haedong Yonggungsa'
  },
  {
    src: 'photos/Headong temple.jpg',
    alt: 'Temple pagoda and colourful lanterns at Haedong Yonggungsa',
    category: 'temple',
    label: 'Temple lanterns'
  },
  {
    src: 'photos/Seokbulsa temple (2).webp',
    alt: 'Seokbulsa Temple building among trees',
    category: 'temple',
    label: 'Seokbulsa Temple'
  },
  {
    src: 'photos/Seokbulsa temple.webp',
    alt: 'Buddhist relief carved into stone at Seokbulsa',
    category: 'temple',
    label: 'Stone relief'
  },
  {
    src: 'photos/Sinseondae Cliff.jpg',
    alt: 'Wide harbour view from Sinseondae Cliff',
    category: 'view',
    label: 'Sinseondae entrance'
  },
  {
    src: 'photos/Sinseondae Cliff (2).jpg',
    alt: 'Sinseondae viewpoint sign among trees',
    category: 'view',
    label: 'Sinseondae harbour view'
  }
];

// ============================================
// COMMON SELECTORS
// ============================================

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  [...parent.querySelectorAll(selector)];

function setActiveFilter(buttons, selected) {
  buttons.forEach((button) => {
    const active = button === selected;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

// ============================================
// DESTINATION CARDS
// ============================================

const destinationGrid = $('#destinationGrid');

function showDestinations(filter = 'all') {
  if (!destinationGrid) return;

  destinationGrid.replaceChildren();

  destinations
    .filter(place => filter === 'all' || place.category === filter)
    .forEach(place => {
      const card = document.createElement('article');
      card.className = 'destination-card';

      const photo = document.createElement('div');
      photo.className = 'destination-photo';

      const image = document.createElement('img');
      image.src = place.image;
      image.alt = `${place.name} in Busan`;
      image.loading = 'lazy';
      photo.append(image);

      const info = document.createElement('div');
      info.className = 'destination-info';

      const tag = document.createElement('span');
      tag.className = 'card-tag';
      tag.textContent = place.categoryName;

      const title = document.createElement('h3');
      title.textContent = place.name;

      const korean = document.createElement('div');
      korean.className = 'korean';
      korean.textContent = place.korean;

      const description = document.createElement('p');
      description.textContent = place.description;

      const details = document.createElement('button');
      details.className = 'text-link';
      details.type = 'button';
      details.dataset.id = String(place.id);
      details.textContent = 'View destination details ↗';

      info.append(tag, title, korean, description, details);
      card.append(photo, info);
      destinationGrid.append(card);
    });
}

showDestinations();

const destinationFilterButtons =
  $$('#destinationFilters .filter-btn');

destinationFilterButtons.forEach(button => {
  button.addEventListener('click', () => {
    setActiveFilter(destinationFilterButtons, button);
    showDestinations(button.dataset.filter);
  });
});

// ============================================
// DESTINATION DETAILS MODAL
// ============================================

const destinationModal = $('#destinationModal');

function closeDestinationDetails() {
  if (!destinationModal) return;

  destinationModal.classList.remove('active');
  destinationModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

function openDestinationDetails(place) {
  if (!place || !destinationModal) return;

  $('#modalImage').src = place.image;
  $('#modalImage').alt = place.name;
  $('#modalCategory').textContent = place.categoryName;
  $('#modalTitle').textContent = place.name;
  $('#modalKorean').textContent = place.korean;
  $('#modalDescription').textContent = place.description;
  $('#modalHighlight').textContent = place.highlight;
  $('#modalTip').textContent = place.tip;
  $('#modalHours').textContent = place.hours;
  $('#modalLocation').textContent = place.location;

  destinationModal.classList.add('active');
  destinationModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  $('#modalClose')?.focus();
}

destinationGrid?.addEventListener('click', event => {
  const button = event.target.closest('button[data-id]');
  if (!button) return;

  const place = destinations.find(
    item => item.id === Number(button.dataset.id)
  );

  openDestinationDetails(place);
});

$('#modalClose')?.addEventListener('click', closeDestinationDetails);

destinationModal?.addEventListener('click', event => {
  if (event.target === destinationModal) {
    closeDestinationDetails();
  }
});

// ============================================
// GALLERY
// ============================================

const galleryGrid = $('#galleryGrid');

function renderGallery(filter = 'all') {
  if (!galleryGrid) return;

  galleryGrid.replaceChildren();

  galleryPhotos
    .filter(photo => filter === 'all' || photo.category === filter)
    .forEach(photo => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'gallery-item';
      item.setAttribute('aria-label', `View larger image: ${photo.alt}`);

      const image = document.createElement('img');
      image.src = photo.src;
      image.alt = photo.alt;
      image.loading = 'lazy';

      const caption = document.createElement('span');
      caption.className = 'gallery-caption';
      caption.textContent = photo.label;

      item.append(image, caption);
      galleryGrid.append(item);
    });
}

renderGallery();

const galleryFilterButtons =
  $$('#galleryFilters .filter-btn');

galleryFilterButtons.forEach(button => {
  button.addEventListener('click', () => {
    setActiveFilter(galleryFilterButtons, button);
    renderGallery(button.dataset.filter);
  });
});

// ============================================
// PHOTO LIGHTBOX
// ============================================

const lightbox = $('#lightbox');
const lightboxImage = $('#lightboxImage');

function closeLightbox() {
  if (!lightbox) return;

  lightbox.classList.remove('active');
  lightbox.setAttribute('aria-hidden', 'true');
}

function openLightbox(src, alt) {
  if (!lightbox || !lightboxImage) return;

  lightboxImage.src = src;
  lightboxImage.alt = alt;

  lightbox.classList.add('active');
  lightbox.setAttribute('aria-hidden', 'false');

  $('#lightboxClose')?.focus();
}

galleryGrid?.addEventListener('click', event => {
  const item = event.target.closest('.gallery-item');
  const image = item?.querySelector('img');

  if (image) openLightbox(image.src, image.alt);
});

$('#lightboxClose')?.addEventListener('click', closeLightbox);

lightbox?.addEventListener('click', event => {
  if (event.target === lightbox) closeLightbox();
});

// ============================================
// ONE-DAY BUSAN ITINERARY
// ============================================

const dayPlan = [
  {
    time: '09:00 – 10:00',
    title: 'Haedong Yonggungsa Temple',
    area: 'GIJANG · MORNING',
    detail: 'Start with the seaside temple, ocean views and coastal pathways.',
    image: 'photos/Headong temple (2).jpg',
    entry: 'Free (₩0)',
    meal: ''
  },
  {
    time: '10:30 – 11:30',
    title: 'Jukseong Dream Church',
    area: 'GIJANG · COAST',
    detail: 'Enjoy the rocky shoreline and photograph the distinctive seaside structure.',
    image: 'photos/Jukseong dream church.jpg',
    entry: 'Free (₩0)',
    meal: ''
  },
  {
    time: '12:00 – 13:00',
    title: 'Lunch in Gijang',
    area: 'LUNCH BREAK',
    detail: 'Take a relaxed lunch break in the Gijang area. Choose a restaurant based on current reviews and opening hours.',
    image: 'photos/Jukseong dream church.jpg',
    entry: 'No entry fee',
    meal: 'Meal cost not included'
  },
  {
    time: '14:15 – 15:20',
    title: 'Eulsukdo Park',
    area: 'HADAN-DONG, SAHA-GU · NATURE PARK',
    detail: 'Explore wetland scenery, open walking paths and seasonal bird habitats. Stay in public areas and follow park conservation rules.',
    image: 'photos/Eulsukdo Park.jpg',
    entry: 'Free (₩0)',
    meal: ''
  },
  {
    time: '16:30 – 17:45',
    title: 'Seokbulsa Temple',
    area: 'BUK-GU · MOUNTAIN',
    detail: 'See the temple and stone reliefs. Allow extra time for the uphill approach.',
    image: 'photos/Seokbulsa temple (2).webp',
    entry: 'Free (₩0)',
    meal: ''
  },
  {
    time: '17:45 – 19:00',
    title: 'Sinseondae Cliff',
    area: 'NAM-GU · EVENING VIEW',
    detail: 'Finish with a wide harbour panorama if daylight and visibility allow.',
    image: 'photos/Sinseondae Cliff (2).jpg',
    entry: 'Free (₩0)',
    meal: ''
  }
];

const dayPlanContainer = $('#dayPlan');

function renderDayPlan() {
  if (!dayPlanContainer) return;

  dayPlanContainer.replaceChildren();

  dayPlan.forEach((stop, index) => {
    const card = document.createElement('article');
    card.className = 'itinerary-card';

    // Number
    const number = document.createElement('div');
    number.className = 'itinerary-number';
    number.textContent = String(index + 1).padStart(2, '0');

    // Cost and time area
    const cost = document.createElement('div');
    cost.className = 'itinerary-cost';

    const time = document.createElement('div');
    time.className = 'itinerary-time';
    time.textContent = `◷  ${stop.time}`;

    const entry = document.createElement('div');
    entry.className = 'cost-line';
    entry.innerHTML = '<span>🎟️</span><span></span>';
    entry.lastElementChild.textContent = `Entry fee: ${stop.entry}`;

    // Bus fare
    const bus = document.createElement('div');
    bus.className = 'cost-line';
    bus.innerHTML = '<span>🚌</span><span>Bus: Approx. ₩1,800 <small>per person</small></span>';

    // Subway fare
    const subway = document.createElement('div');
    subway.className = 'cost-line';
    subway.innerHTML = '<span>🚇</span><span>Subway: Approx. ₩1,800 <small>per person</small></span>';

    // Taxi fare
    const taxi = document.createElement('div');
    taxi.className = 'cost-line';
    taxi.innerHTML = '<span>🚕</span><span>Taxi: Approx. ₩15,000 <small>per trip</small></span>';

    cost.append(time, entry, bus, subway, taxi);

    if (stop.meal) {
      const meal = document.createElement('div');
      meal.className = 'cost-line';
      meal.innerHTML = '<span>🍽️</span><span></span>';
      meal.lastElementChild.textContent = stop.meal;
      cost.append(meal);
    }

    // Destination information
    const info = document.createElement('div');
    info.className = 'itinerary-info';

    const area = document.createElement('span');
    area.className = 'itinerary-area';
    area.textContent = stop.area;

    const title = document.createElement('h3');
    title.textContent = stop.title;

    const detail = document.createElement('p');
    detail.textContent = stop.detail;

    info.append(area, title, detail);

    // Destination image
    const image = document.createElement('img');
    image.className = 'itinerary-image';
    image.src = stop.image;
    image.alt = stop.title;
    image.loading = 'lazy';

    card.append(number, cost, info, image);
    dayPlanContainer.append(card);
  });

  // Itinerary summary
  const summary = document.createElement('div');
  summary.className = 'itinerary-summary';

  const summaryTitle = document.createElement('strong');
  summaryTitle.textContent = 'Estimated transportation costs';

  const summaryDescription = document.createElement('p');
  summaryDescription.textContent =
    'Bus: approx. ₩1,800 per person · Subway: approx. ₩1,800 per person · Taxi: approx. ₩15,000 per trip.';

  const summaryNote = document.createElement('small');
  summaryNote.textContent =
    'These are example estimates, not confirmed fares for each journey. Actual costs depend on distance, route, transfers and taxi meter. Meal expenses are not included.';

  summary.append(summaryTitle, summaryDescription, summaryNote);

  dayPlanContainer.after(summary);
}

renderDayPlan();

// ============================================
// OFFLINE FAQ CHATBOT
// ============================================

const chatMessages = $('#chatMessages');
const chatForm = $('#chatForm');
const chatInput = $('#chatInput');

function addMessage(message, className) {
  if (!chatMessages) return;

  const bubble = document.createElement('div');
  bubble.className = `message ${className}`;
  bubble.textContent = message;

  chatMessages.append(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

const chatbotAnswers = [
  {
    test: q => /^(hi|hello|hey|good morning|good afternoon)\b/.test(q),
    answer: 'Hello! Welcome to Nepal Majesty Tour. Ask me about Busan destinations, photos, travel tips or the one-day plan.'
  },
  {
    test: q => /(five|all)\s*(destination|place)|destination list|what places|which places|list.*place/.test(q),
    answer: 'The five featured destinations are Jukseong Dream Church, Eulsukdo Park, Haedong Yonggungsa Temple, Seokbulsa Temple and Sinseondae Cliff.'
  },
  {
    test: q => /jukseong|dream church/.test(q),
    answer: 'Jukseong Dream Church is a seaside filming set in Gijang, known for its rocky shore and ocean backdrop.'
  },
  {
    test: q => /eulsukdo|wetland|birdwatch|nature/.test(q),
    answer: 'Eulsukdo Park (을숙도공원) is at 1142-10 Hadan-dong, Saha-gu, Busan. It features wetlands, reed fields, migratory bird habitats, walking and cycling paths, and the Nakdong Estuary Eco Center.'
  },
  {
    test: q => /haedong|yonggungsa/.test(q),
    answer: 'Haedong Yonggungsa is a seaside Buddhist temple in Gijang. Visitors come for its coastal setting, ocean views and temple architecture.'
  },
  {
    test: q => /seokbulsa|rock.*carv|carv.*rock/.test(q),
    answer: 'Seokbulsa is a mountain temple known for Buddhist figures and reliefs carved into rock cliffs. The uphill approach can be steep.'
  },
  {
    test: q => /sinseondae|cliff|harbour|harbor|port view/.test(q),
    answer: 'Sinseondae Cliff is a harbour-side viewpoint with broad views across Busan Port, nearby islands and the coastline.'
  },
  {
    test: q => /temple|buddhist|lantern/.test(q),
    answer: 'The two temple destinations are Haedong Yonggungsa beside the sea and Seokbulsa in a mountain setting with rock-carved Buddhist reliefs.'
  },
  {
    test: q => /photo|photograph|picture|instagram|camera|viewpoint/.test(q),
    answer: 'For coastal photos, try Jukseong Dream Church or Haedong Yonggungsa. For harbour panoramas, visit Sinseondae Cliff. Eulsukdo Park is best for wetland and nature photography.'
  },
  {
    test: q => /lunch|food|restaurant|eat|meal|cafe|café/.test(q),
    answer: 'The suggested lunch stop is in Gijang, near the two morning destinations. Check Naver Map or KakaoMap for restaurants with current menus and opening hours.'
  },
  {
    test: q => /one day|one-day|same day|all five.*day|visit.*five/.test(q),
    answer: 'The sample one-day plan runs from 09:00 to 19:00 and includes all five places plus lunch. It is an ambitious route because the destinations are spread across Busan. Use public buses and the subway, and check travel times before setting out.'
  },
  {
    test: q => /itinerary|schedule|plan|route/.test(q),
    answer: 'Suggested schedule: 09:00 Haedong Yonggungsa; 10:30 Jukseong Dream Church; 12:00 lunch in Gijang; 14:15 Eulsukdo Park; 16:30 Seokbulsa; 17:45 Sinseondae. Allow extra travel time.'
  },
  {
    test: q => /transport|bus|subway|metro|how.*reach|direction|travel time|naver|kakao/.test(q),
    answer: 'Use public buses and the subway to travel around Busan. The itinerary shows example transport costs, but actual fares depend on your route and transfers. Check Naver Map or KakaoMap for current routes and travel times.'
  },
  {
    test: q => /hour|open|close|opening/.test(q),
    answer: 'Opening hours and access can change, especially at temples and outdoor viewpoints. Check the latest local information before travelling.'
  },
  {
    test: q => /weather|winter|summer|spring|autumn|fall|season/.test(q),
    answer: 'Weather and visibility affect coastal and harbour views. Check the forecast before visiting. Seasonal conditions can also affect birdwatching at Eulsukdo Park.'
  },
  {
    test: q => /entrance|ticket|fee|price|cost|free/.test(q),
    answer: 'The itinerary lists free entry for the featured stops. Example transport estimates are bus ₩1,800, subway ₩1,800 per person and taxi around ₩15,000 per trip. Actual fares depend on route and distance.'
  },
  {
    test: q => /family|children|kid|elderly|older people/.test(q),
    answer: 'Eulsukdo Park can suit a relaxed nature visit, while temples and viewpoints may involve steps or uneven paths. Check accessibility before travelling with children or older visitors.'
  },
  {
    test: q => /gallery|image|how many photos/.test(q),
    answer: 'The gallery contains all 10 photographs supplied for this project, with two photos for each of the five destinations. Select a photo to enlarge it.'
  },
  {
    test: q => /contact|team|email|phone|member/.test(q),
    answer: 'The Contact section lists Prashant Dahal, Krishal Adhikari and Gautam Puja with their student and contact details.'
  },
  {
    test: q => /about|website|project|nepal majesty/.test(q),
    answer: 'Nepal Majesty Tour is a student tourism project showcasing five selected destinations in Busan, South Korea, with destination information, a photo gallery, visitor tips and a suggested day trip.'
  },
  {
    test: q => /thank/.test(q),
    answer: 'You’re welcome! Enjoy exploring Busan with Nepal Majesty Tour.'
  }
];

function getBotAnswer(question) {
  const q = question
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[’']/g, '')
    .replace(/[?!.,]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return chatbotAnswers.find(item => item.test(q))?.answer ||
    'I can help with the five destinations, photo gallery, lunch, public transport, opening information, visitor tips and the one-day itinerary. Try asking about Eulsukdo Park or Jukseong.';
}

function sendChat(question) {
  const clean = question.trim();

  if (!clean || !chatMessages) return;

  addMessage(clean, 'user-message');
  addMessage(getBotAnswer(clean), 'bot-message');
}

chatForm?.addEventListener('submit', event => {
  event.preventDefault();

  sendChat(chatInput.value);

  chatInput.value = '';
  chatInput.focus();
});

$$('.quick-questions button').forEach(button => {
  button.addEventListener('click', () => {
    sendChat(button.dataset.question || '');
  });
});

// ============================================
// RESPONSIVE NAVIGATION
// ============================================

const menuToggle = $('#menuToggle');
const mainNav = $('#mainNav');

menuToggle?.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');

  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute(
    'aria-label',
    open ? 'Close navigation' : 'Open navigation'
  );

  menuToggle.textContent = open ? '×' : '☰';
});

$$('#mainNav a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');

    if (menuToggle) menuToggle.textContent = '☰';
  });
});

// ============================================
// CLOSE MODALS WITH ESCAPE KEY
// ============================================

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeLightbox();
    closeDestinationDetails();
  }
});
