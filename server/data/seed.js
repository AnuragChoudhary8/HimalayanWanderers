require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Trek = require('../models/Trek');

const treks = [
  {
    name: 'Hampta Pass Trek',
    slug: 'hampta-pass',
    tagline: 'Cross the Dramatic Valley Divide from Kullu to Lahaul',
    description:
      'The Hampta Pass Trek is one of the most dramatic crossover routes in the Himalayas, traversing a breathtaking divide between the lush, green Kullu Valley and the stark, moon-like landscapes of Lahaul. At 4,270m, the pass rewards trekkers with views that span two entirely different worlds — dense forests and alpine meadows on one side, barren high-altitude plateaus on the other. Often combined with a visit to Chandratal Lake, this trek is a masterclass in Himalayan contrasts and is ideal for those looking to experience true mountain wilderness without extreme difficulty.',
    region: 'Himachal Pradesh',
    difficulty: 'Moderate',
    duration: 5,
    maxAltitude: '4,270m (14,009 ft)',
    bestSeason: ['June', 'July', 'August', 'September'],
    startPoint: 'Jobra (near Manali)',
    endPoint: 'Chatru / Chhatru',
    price: 49900, // cents = $499
    priceDisplay: '$499',
    groupSizeMax: 12,
    coverImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80',
      'https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80',
      'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=1200&q=80',
    ],
    highlights: [
      'Dramatic crossover between Kullu and Lahaul valleys',
      'Stunning views of Deo Tibba and Indrasan peaks',
      'Optional extension to Chandratal Lake',
      'Camp beside glacial streams and alpine meadows',
      'Night sky photography opportunities at 3,500m+',
    ],
    itinerary: [
      { day: 1, title: 'Manali to Jobra — Trek to Chikha', description: 'Drive from Manali to Jobra (2,900m) where the trail begins. Trek through dense pine and oak forests alongside the Rani Nallah stream to reach the meadow camp at Chikha (3,100m).', elevation: '3,100m', distance: '4 km', duration: '3–4 hours' },
      { day: 2, title: 'Chikha to Balu Ka Ghera', description: 'The trail opens up dramatically as you ascend through alpine meadows carpeted with wildflowers. Cross several streams and reach Balu Ka Ghera (3,650m), a glacial moraine campsite with your first views of the Hampta Pass ridge.', elevation: '3,650m', distance: '7 km', duration: '5–6 hours' },
      { day: 3, title: 'Balu Ka Ghera — Cross Hampta Pass — Shea Goru', description: 'The highlight of the trek. An early start for the steep ascent to Hampta Pass (4,270m). At the top, the Kullu Valley disappears behind you and the desolate beauty of Lahaul spreads ahead. Descend steeply to Shea Goru camp (3,800m).', elevation: '4,270m (pass)', distance: '10 km', duration: '7–8 hours' },
      { day: 4, title: 'Shea Goru to Chatru', description: 'A long descent through the extraordinary lunar landscape of the Lahaul side. The barren scree slopes and glacial rivers contrast sharply with yesterday\'s meadows. Reach the roadhead at Chatru (3,360m).', elevation: '3,360m', distance: '9 km', duration: '5–6 hours' },
      { day: 5, title: 'Chatru — Optional Chandratal — Return Manali', description: 'Optional drive to the mesmerising Chandratal (Moon Lake) at 4,300m before returning to Manali via the dramatic Rohtang Pass road.', elevation: '4,300m (optional)', distance: 'Drive', duration: 'Full day' },
    ],
    inclusions: [
      'Experienced, certified trek leader and support staff',
      'All camping equipment (tents, sleeping bags, mats)',
      'All meals during the trek (breakfast, packed lunch, dinner)',
      'Transport from Manali to Jobra and return from Chatru',
      'First aid kit and emergency oxygen cylinder',
      'Trekking permit and forest fees',
    ],
    exclusions: [
      'Travel to/from Manali',
      'Personal travel insurance',
      'Porter charges for personal luggage',
      'Chandratal extension charges (extra ₹800)',
      'Tips for support staff',
      'Any expenses of personal nature',
    ],
    faqs: [
      { question: 'Is the Hampta Pass Trek suitable for beginners?', answer: 'The trek is rated Moderate and is suitable for those with basic fitness. Prior trekking experience of at least 2–3 easy treks is recommended due to the high pass crossing.' },
      { question: 'What is the best time to do Hampta Pass?', answer: 'June to early October. July–August is the most popular window, while September offers clearer skies and fewer crowds.' },
      { question: 'Is Chandratal Lake included?', answer: 'Chandratal is an optional extension on Day 5. It can be added for a small additional cost. We strongly recommend it — the lake is extraordinary.' },
    ],
    isFeatured: true,
    popularityScore: 850,
    availableDates: [
      { startDate: new Date('2025-06-15'), endDate: new Date('2025-06-19'), seatsTotal: 12, seatsBooked: 4 },
      { startDate: new Date('2025-07-10'), endDate: new Date('2025-07-14'), seatsTotal: 12, seatsBooked: 8 },
      { startDate: new Date('2025-08-05'), endDate: new Date('2025-08-09'), seatsTotal: 12, seatsBooked: 2 },
      { startDate: new Date('2025-09-12'), endDate: new Date('2025-09-16'), seatsTotal: 12, seatsBooked: 0 },
    ],
  },
  {
    name: 'Roopkund Trek',
    slug: 'roopkund',
    tagline: 'Trek to the Mysterious Skeleton Lake of the Himalayas',
    description:
      'Roopkund Trek leads to one of the most haunting and beautiful destinations in the Indian Himalayas — a glacial lake at 5,029m famously known as the "Skeleton Lake" due to the ancient human remains found on its shores. The journey winds through dense rhododendron forests, open grasslands of Ali and Bedni Bugyal, and dramatic rock ridges before the final push to the enigmatic lake. With staggering views of Trishul (7,120m) and Nanda Ghunti throughout, Roopkund is both a high-altitude challenge and an unforgettable cultural mystery.',
    region: 'Uttarakhand',
    difficulty: 'Challenging',
    duration: 8,
    maxAltitude: '5,029m (16,499 ft)',
    bestSeason: ['May', 'June', 'September', 'October'],
    startPoint: 'Lohajung',
    endPoint: 'Lohajung',
    price: 69900, // $699
    priceDisplay: '$699',
    groupSizeMax: 12,
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80',
      'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=1200&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
      'https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80',
    ],
    highlights: [
      'The legendary Skeleton Lake at 5,029m',
      'Panoramic views of Trishul (7,120m) and Nanda Ghunti (6,309m)',
      'Vast rolling meadows of Ali and Bedni Bugyal',
      'Ancient Latu Devta temple and local mountain culture',
      'One of India\'s most iconic high-altitude treks',
    ],
    itinerary: [
      { day: 1, title: 'Arrival at Lohajung (2,270m)', description: 'Arrive at Lohajung village, a quaint mountain settlement that serves as the gateway to Roopkund. Acclimatise, meet your team, and receive your trek briefing.', elevation: '2,270m', distance: '—', duration: 'Rest day' },
      { day: 2, title: 'Lohajung to Didna Village', description: 'Descend through terraced fields and oak forests to the Wan Gad valley before climbing to the traditional village of Didna (2,640m).', elevation: '2,640m', distance: '9 km', duration: '5–6 hours' },
      { day: 3, title: 'Didna to Ali Bugyal', description: 'The trail climbs steeply through rhododendron forests before emerging onto Ali Bugyal (3,660m) — vast open meadows stretching like green carpets with the Himalayan giants as a backdrop.', elevation: '3,660m', distance: '8 km', duration: '6 hours' },
      { day: 4, title: 'Ali Bugyal to Bedni Bugyal', description: 'Walk across the sweeping highland meadows of Bedni Bugyal (3,354m), passing the sacred Bedni Kund lake and the ancient Latu Devta temple. Camping here is among the finest on any Indian trek.', elevation: '3,354m', distance: '5 km', duration: '3–4 hours' },
      { day: 5, title: 'Bedni Bugyal to Patar Nachauni', description: 'Ascend through mixed terrain to the high camp at Patar Nachauni (3,850m) as views of Trishul fill the horizon.', elevation: '3,850m', distance: '7 km', duration: '5–6 hours' },
      { day: 6, title: 'Patar Nachauni to Bhagwabasa', description: 'Trek to Bhagwabasa (4,400m), the last camp before Roopkund. The landscape turns barren and rocky — you are firmly in high-altitude territory. Rest for tomorrow\'s summit push.', elevation: '4,400m', distance: '5 km', duration: '4 hours' },
      { day: 7, title: 'Summit Day — Bhagwabasa to Roopkund and Return', description: 'A pre-dawn start for the dramatic scramble to Roopkund (5,029m). Stand beside the eerie, ice-rimmed lake with Trishul towering above. Return to Bedni Bugyal camp after the experience.', elevation: '5,029m (Roopkund)', distance: '8 km', duration: '7–8 hours' },
      { day: 8, title: 'Bedni Bugyal to Lohajung', description: 'Descend all the way back to Lohajung through the forests, savouring final views and celebrating an incredible achievement.', elevation: '2,270m', distance: '14 km', duration: '7 hours' },
    ],
    inclusions: [
      'Experienced high-altitude certified trek guide',
      'All camping equipment',
      'All meals from Day 1 dinner to Day 8 lunch',
      'Shared transport from Kathgodam/Rishikesh to Lohajung',
      'Emergency evacuation support',
      'Forest permits and trek fees',
    ],
    exclusions: [
      'Travel to Kathgodam or Rishikesh',
      'Personal travel and medical insurance',
      'Crampons rental (₹500 if required)',
      'Porter charges for personal luggage',
      'Tips for trek staff',
    ],
    faqs: [
      { question: 'How difficult is the Roopkund Trek?', answer: 'Roopkund is a challenging high-altitude trek reaching 5,029m. You need good fitness, prior trekking experience at altitude, and must complete the medical fitness form before joining.' },
      { question: 'What is the skeleton mystery of Roopkund?', answer: 'Hundreds of human skeletal remains dating back to the 9th century have been found in and around the lake. Research suggests they were pilgrims caught in a sudden catastrophic hailstorm — one of history\'s most fascinating mountain mysteries.' },
    ],
    isFeatured: true,
    popularityScore: 920,
    availableDates: [
      { startDate: new Date('2025-05-20'), endDate: new Date('2025-05-27'), seatsTotal: 12, seatsBooked: 7 },
      { startDate: new Date('2025-09-15'), endDate: new Date('2025-09-22'), seatsTotal: 12, seatsBooked: 3 },
      { startDate: new Date('2025-10-05'), endDate: new Date('2025-10-12'), seatsTotal: 12, seatsBooked: 0 },
    ],
  },
  {
    name: 'Buran Ghati Trek',
    slug: 'buran-ghati',
    tagline: 'A Hidden High-Altitude Gem with a Thrilling Snow Descent',
    description:
      'Buran Ghati is one of Himachal Pradesh\'s best-kept trekking secrets — a challenging high-altitude route that culminates in an extraordinary snow slope rappel from the 4,700m pass. The trek passes through the pristine Tirung Valley, ancient alpine forests, and remote villages rarely visited by outsiders, before the final scramble to the pass with its jaw-dropping views of the Dhauladhar and Kinnaur ranges. The snow descent is the highlight — an experience unlike any other standard trek in India.',
    region: 'Himachal Pradesh',
    difficulty: 'Challenging',
    duration: 7,
    maxAltitude: '4,700m (15,420 ft)',
    bestSeason: ['May', 'June', 'October'],
    startPoint: 'Janglik (Chirgaon valley)',
    endPoint: 'Barua village',
    price: 59900, // $599
    priceDisplay: '$599',
    groupSizeMax: 10,
    coverImage: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80',
      'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=1200&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
    ],
    highlights: [
      'Thrilling snow rappel descent from Buran Ghati Pass',
      'Remote Tirung Valley barely touched by tourism',
      'Stunning views of Dhauladhar and Kinnaur Kailash ranges',
      'Tranquil Tirung Lake at 4,400m',
      'Authentic Himachali village stays at trail edges',
    ],
    itinerary: [
      { day: 1, title: 'Drive to Janglik and Camp', description: 'Drive from Shimla to Janglik (2,850m), a small village at the start of the Tirung Valley. Set up camp and acclimatise.', elevation: '2,850m' },
      { day: 2, title: 'Janglik to Dayara', description: 'Trek through dense oak and maple forests alongside the Tirung Nallah to camp at Dayara (3,400m).', elevation: '3,400m', distance: '8 km', duration: '5–6 hours' },
      { day: 3, title: 'Dayara to Litham', description: 'The valley widens as you ascend to the high meadow camp of Litham (3,600m) with spectacular mountain vistas.', elevation: '3,600m', distance: '7 km', duration: '5 hours' },
      { day: 4, title: 'Litham to Dunda Lake', description: 'Trek to the pristine Dunda (Tirung) Lake at 4,200m, a high-altitude jewel surrounded by snow peaks. Camp by the lakeside.', elevation: '4,200m', distance: '6 km', duration: '5 hours' },
      { day: 5, title: 'Summit Day — Buran Ghati Pass (4,700m)', description: 'The most exhilarating day. Ascend to the pass on snow and ice. From the top, a breathtaking snow rappel descends to Barua Valley. Fixed ropes provided.', elevation: '4,700m', distance: '8 km', duration: '7–8 hours' },
      { day: 6, title: 'Barua to Sangla', description: 'Trek and drive through the stunning Kinnaur Valley to the beautiful Sangla village.', elevation: '2,680m' },
      { day: 7, title: 'Sangla to Shimla (Departure)', description: 'Scenic drive back through the Kinnaur Valley and Sutlej gorge to Shimla.', elevation: '—' },
    ],
    inclusions: ['Certified guide and support staff', 'All camping meals', 'Tents and sleeping gear', 'Rappelling equipment and safety gear', 'Forest permits', 'Transport Shimla to Janglik and Sangla to Shimla'],
    exclusions: ['Personal insurance', 'Porter charges', 'Travel to Shimla', 'Tips for staff'],
    faqs: [
      { question: 'Is experience with snow and rappelling required?', answer: 'No prior rappelling experience is needed — our guides are certified and will brief and assist you fully. However, good overall fitness is essential as this is a challenging high-altitude trek.' },
    ],
    isFeatured: true,
    popularityScore: 720,
    availableDates: [
      { startDate: new Date('2025-05-25'), endDate: new Date('2025-05-31'), seatsTotal: 10, seatsBooked: 5 },
      { startDate: new Date('2025-10-01'), endDate: new Date('2025-10-07'), seatsTotal: 10, seatsBooked: 2 },
    ],
  },
  {
    name: 'Pin Bhaba Pass Trek',
    slug: 'pin-bhaba-pass',
    tagline: 'From Dense Himalayan Forest to High-Altitude Desert in 6 Days',
    description:
      'Pin Bhaba Pass is one of the most geographically striking treks in India, connecting the green Bhaba Valley of Kinnaur to the arid, wind-sculpted Pin Valley of Spiti. In just six days, the landscape transforms from lush deodar forests and turquoise streams to the near-Martian topography of the Trans-Himalayan desert. At 4,865m, the pass sits on a dramatic knife-edge between two ecological worlds, making this a bucket-list crossing for serious trekkers who want both beauty and remoteness.',
    region: 'Himachal Pradesh / Spiti',
    difficulty: 'Challenging',
    duration: 6,
    maxAltitude: '4,865m (15,961 ft)',
    bestSeason: ['July', 'August', 'September'],
    startPoint: 'Kafnu (Kinnaur)',
    endPoint: 'Mudh Village (Spiti)',
    price: 64900, // $649
    priceDisplay: '$649',
    groupSizeMax: 10,
    coverImage: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80',
      'https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80',
    ],
    highlights: [
      'Dramatic landscape shift from green Kinnaur to barren Spiti',
      'Remote, pristine trail with minimal tourist traffic',
      'Stunning Pin Valley and its ancient Tibetan monasteries',
      'Crossing two ecological and climatic zones on one trek',
      'Wildlife sightings — Himalayan Ibex, Blue Sheep possible',
    ],
    itinerary: [
      { day: 1, title: 'Kafnu to Mulling Camp', description: 'Begin trekking from Kafnu (2,600m) through the beautiful Bhaba Valley. Lush forests accompany the river all the way to Mulling camp (3,100m).', elevation: '3,100m', distance: '10 km', duration: '5–6 hours' },
      { day: 2, title: 'Mulling to Kara', description: 'The trail climbs higher as the valley narrows. Reach the camp at Kara (3,650m) with first views of glaciers ahead.', elevation: '3,650m', distance: '8 km', duration: '6 hours' },
      { day: 3, title: 'Kara to Base Camp (Phutsirang)', description: 'Ascend steeply through moraine and glacial debris to base camp at 4,400m. The terrain becomes rugged and wild.', elevation: '4,400m', distance: '7 km', duration: '6–7 hours' },
      { day: 4, title: 'Pass Day — Pin Bhaba Pass (4,865m) to Pin Valley', description: 'The dramatic crossing. Summit the pass early morning and descend steeply into the barren, ochre landscape of Pin Valley. Camp at Tari Khango (4,100m).', elevation: '4,865m (pass)', distance: '9 km', duration: '8 hours' },
      { day: 5, title: 'Tari Khango to Mudh Village', description: 'Descend through the extraordinary Pin Valley — all rock, sky, and ancient river terraces — to the remote village of Mudh (3,620m).', elevation: '3,620m', distance: '12 km', duration: '6 hours' },
      { day: 6, title: 'Mudh to Kaza — Departure', description: 'Drive from Mudh through the stunning Spiti Valley to Kaza, the regional capital, for onward connections.', elevation: '3,800m', distance: 'Drive' },
    ],
    inclusions: ['Experienced trek leader', 'All camping meals', 'Tents and sleeping gear', 'Kinnaur–Spiti inner line permits', 'Transport Shimla to Kafnu and Mudh to Kaza'],
    exclusions: ['Travel to Shimla or from Kaza', 'Personal insurance', 'Porter charges', 'Tips'],
    faqs: [
      { question: 'Do I need an inner line permit for this trek?', answer: 'Yes — Kinnaur and Spiti both require an Inner Line Permit. We handle this for all trekkers as part of your package.' },
    ],
    isFeatured: false,
    popularityScore: 680,
    availableDates: [
      { startDate: new Date('2025-07-20'), endDate: new Date('2025-07-25'), seatsTotal: 10, seatsBooked: 3 },
      { startDate: new Date('2025-08-18'), endDate: new Date('2025-08-23'), seatsTotal: 10, seatsBooked: 0 },
    ],
  },
  {
    name: 'Kheerganga Trek',
    slug: 'kheerganga',
    tagline: 'Natural Hot Springs at the Heart of the Sacred Parvati Valley',
    description:
      'Kheerganga is the perfect introduction to Himalayan trekking — a relatively gentle ascent through the mystical Parvati Valley to a natural hot spring campsite at 2,950m. The trail passes through dense Himalayan cedar forests, meadows filled with wildflowers, and ancient pilgrimage sites sacred to Lord Shiva. At the top, trekkers soak in milky-white natural hot springs surrounded by snow-dusted peaks — a moment of pure, earned bliss. For first-timers, Kheerganga offers the full mountain magic without extreme altitude or technical difficulty.',
    region: 'Himachal Pradesh / Parvati Valley',
    difficulty: 'Easy',
    duration: 2,
    maxAltitude: '2,950m (9,678 ft)',
    bestSeason: ['April', 'May', 'June', 'July', 'August', 'September', 'October'],
    startPoint: 'Barshaini / Nakthan',
    endPoint: 'Barshaini / Nakthan',
    price: 19900, // $199
    priceDisplay: '$199',
    groupSizeMax: 15,
    coverImage: 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=1200&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80',
    ],
    highlights: [
      'Natural hot water springs — relax after the climb',
      'Sacred pilgrimage trail through the Parvati Valley',
      'Dense cedar and birch forests throughout the route',
      'Beautiful views of Kullu and Parvati Valley peaks',
      'Perfect first Himalayan trek for all ages',
    ],
    itinerary: [
      { day: 1, title: 'Barshaini to Kheerganga', description: 'Start from Barshaini (2,200m) and trek through the stunning Parvati Valley. Pass through Kalga village, open meadows, and forested ridges to reach Kheerganga (2,950m). Evening dip in the sacred hot springs.', elevation: '2,950m', distance: '12 km', duration: '5–6 hours' },
      { day: 2, title: 'Kheerganga to Barshaini — Return', description: 'Morning sunrise over the peaks, final soak in the springs, and a relaxed descent back to Barshaini via the same forest trail.', elevation: '2,200m', distance: '12 km', duration: '4–5 hours' },
    ],
    inclusions: ['Trek guide', 'Camping at Kheerganga', 'Meals during trek (dinner Day 1, breakfast Day 2)', 'Transport from Kasol to Barshaini'],
    exclusions: ['Travel to Kasol', 'Hot spring entry fee (₹100)', 'Personal insurance', 'Tips'],
    faqs: [
      { question: 'Is Kheerganga suitable for children?', answer: 'Yes, children aged 8 and above can complete this trek comfortably. It is the ideal family or first-timer trek with manageable distance and low altitude.' },
      { question: 'Can we trek in monsoon?', answer: 'Kheerganga is accessible in light monsoon but trails can be slippery. We recommend June or September for the best experience.' },
    ],
    isFeatured: false,
    popularityScore: 780,
    availableDates: [
      { startDate: new Date('2025-05-10'), endDate: new Date('2025-05-11'), seatsTotal: 15, seatsBooked: 6 },
      { startDate: new Date('2025-06-07'), endDate: new Date('2025-06-08'), seatsTotal: 15, seatsBooked: 10 },
      { startDate: new Date('2025-07-05'), endDate: new Date('2025-07-06'), seatsTotal: 15, seatsBooked: 2 },
      { startDate: new Date('2025-08-02'), endDate: new Date('2025-08-03'), seatsTotal: 15, seatsBooked: 0 },
      { startDate: new Date('2025-09-06'), endDate: new Date('2025-09-07'), seatsTotal: 15, seatsBooked: 0 },
    ],
  },
];

const seed = async () => {
  await connectDB();
  try {
    await Trek.deleteMany({});
    await Trek.insertMany(treks);
    console.log(`✅ Seeded ${treks.length} treks successfully`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  }
};

seed();
