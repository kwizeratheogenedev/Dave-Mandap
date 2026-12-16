// All business content lives here so the salon's real prices, photos and hours
// can be swapped in without touching the design.

export const DEMO = {
  enabled: true,
  // Shown in the demo ribbon. Replace with your name / studio and number.
  preparedBy: 'Your Studio Name',
  contact: '+250 7XX XXX XXX',
};

export const business = {
  name: 'Dave Mandap Salon & Spa',
  short: 'Dave Mandap',
  owner: 'Dave Mandap',
  phoneDisplay: '0780 050 467',
  phoneIntl: '+250780050467',
  whatsapp: '250780050467',
  street: '33 KG 267 St',
  area: 'Kisimenti',
  city: 'Kigali',
  country: 'Rwanda',
  plusCode: '3435+GX Kigali',
  lat: -1.9461723,
  lng: 30.1099498,
  mapsUrl:
    'https://www.google.com/maps/place/Dave+Mandap+Salon+%26+Spa/@-1.9461723,30.1099498,17z',
  reviewsUrl:
    'https://www.google.com/maps/place/Dave+Mandap+Salon+%26+Spa/@-1.9461723,30.1099498,17z',
  rating: 4.8,
  reviewCount: 60,
  instagram: 'https://www.instagram.com/davemandap/',
  tiktok: 'https://www.tiktok.com/@mandaplacsinadave',
  payments: ['Visa & Mastercard', 'Debit cards', 'Tap-to-pay (NFC)'],
};

// 0 = Sunday … 6 = Saturday. Times are 24h, Kigali time (UTC+2).
export const hours = [
  { day: 'Monday', idx: 1, open: '08:00', close: '19:00' },
  { day: 'Tuesday', idx: 2, open: '08:00', close: '19:00' },
  { day: 'Wednesday', idx: 3, open: '08:00', close: '19:00' },
  { day: 'Thursday', idx: 4, open: '08:00', close: '19:00' },
  { day: 'Friday', idx: 5, open: '08:00', close: '19:00' },
  { day: 'Saturday', idx: 6, open: '08:00', close: '19:00' },
  { day: 'Sunday', idx: 0, open: '11:00', close: '19:00' },
];

export type Service = {
  id: string;
  name: string;
  desc: string;
  mins: number;
  price: number;
  from?: boolean;
};

export type Category = { id: string; label: string; blurb: string; items: Service[] };

// SAMPLE prices (RWF) – to be replaced with the salon's real menu.
export const menu: Category[] = [
  {
    id: 'hair',
    label: 'Haircuts',
    blurb: 'Every cut includes a wash and a short head & shoulder massage.',
    items: [
      { id: 'mens-cut', name: "Men's haircut", desc: 'Consultation, precision cut, wash and style.', mins: 45, price: 10000 },
      { id: 'fade', name: 'Fade & detail cut', desc: 'Skin or taper fade with sharp line-up.', mins: 60, price: 12000 },
      { id: 'beard', name: 'Beard trim & shape', desc: 'Shaped, lined and finished with hot towel.', mins: 20, price: 5000 },
      { id: 'womens-cut', name: "Women's cut & blow-dry", desc: 'Layers, bobs and long-hair shaping.', mins: 60, price: 20000 },
      { id: 'kids', name: "Kids' cut (under 12)", desc: 'Patient, quick and friendly.', mins: 30, price: 6000 },
      { id: 'blowdry', name: 'Wash & blow-dry', desc: 'Smooth, volume or curls.', mins: 40, price: 10000 },
    ],
  },
  {
    id: 'colour',
    label: 'Colour & treatments',
    blurb: 'Colour and chemical services start with a free consultation.',
    items: [
      { id: 'roots', name: 'Root touch-up', desc: 'Grey coverage or regrowth refresh.', mins: 90, price: 30000 },
      { id: 'full-colour', name: 'Full colour', desc: 'One shade, root to ends.', mins: 120, price: 45000, from: true },
      { id: 'highlights', name: 'Highlights & balayage', desc: 'Foils or hand-painted, toned to finish.', mins: 150, price: 60000, from: true },
      { id: 'rebond', name: 'Hair rebonding', desc: 'Long-lasting straight, sleek finish.', mins: 180, price: 70000, from: true },
      { id: 'perm', name: 'Spiral perm', desc: 'Defined, bouncy curls.', mins: 150, price: 50000, from: true },
      { id: 'repair', name: 'Repair treatment', desc: 'Deep-conditioning keratin mask.', mins: 60, price: 25000 },
    ],
  },
  {
    id: 'spa',
    label: 'Spa & massage',
    blurb: 'Add a massage to any visit, or come in just to unwind.',
    items: [
      { id: 'scalp', name: 'Scalp treatment & head massage', desc: 'Exfoliate, nourish and release tension.', mins: 30, price: 10000 },
      { id: 'back', name: 'Back & shoulder massage', desc: 'Our most-loved add-on.', mins: 30, price: 15000 },
      { id: 'body', name: 'Full body massage', desc: 'Relaxing oil massage.', mins: 60, price: 30000 },
      { id: 'facial', name: 'Express facial', desc: 'Cleanse, mask and glow.', mins: 30, price: 15000 },
    ],
  },
  {
    id: 'beauty',
    label: 'Nails & beauty',
    blurb: 'Finishing touches for every occasion.',
    items: [
      { id: 'mani', name: 'Manicure', desc: 'Shape, cuticle care and polish.', mins: 40, price: 8000 },
      { id: 'pedi', name: 'Pedicure', desc: 'Soak, scrub and polish.', mins: 50, price: 10000 },
      { id: 'gel', name: 'Gel polish', desc: 'Chip-resistant, two-week shine.', mins: 60, price: 15000 },
      { id: 'makeup', name: 'Event make-up', desc: 'Weddings, parties and photos.', mins: 60, price: 25000, from: true },
    ],
  },
];

export const ritual = {
  id: 'ritual',
  name: 'The Mandap Ritual',
  mins: 75,
  price: 18000,
  steps: [
    'Consultation about your hair type and style',
    'Precision cut by Dave',
    'Wash with scalp treatment',
    'Hot towel and head massage',
    'Back & shoulder massage finish',
  ],
};

// Real Google reviews (short excerpts, reviewer names abbreviated).
export const reviews = [
  { quote: 'The price is great, everyone is incredibly nice and welcoming.', name: 'Nergis Z.', meta: 'Google review · 5★' },
  { quote: 'The best Salon and Spa in Kigali, Rwanda.', name: 'Dexter B.', meta: 'Google review · 5★' },
  { quote: 'I am from Europe and I got great haircut. Dave is great barber… Highly recommended!', name: 'Vytautas E.', meta: 'Google review · 5★' },
];

export const highlights = [
  { title: 'Every hair type', text: 'European, Asian and African hair: straight, fine, curly or coily. Clients from every continent trust us with it.' },
  { title: 'Cut + massage', text: 'Head, back and shoulder massage is part of the visit, not an expensive extra.' },
  { title: 'Calm, clean studio', text: 'A quiet space away from the city rush, with a view. Fresh water is always on us.' },
  { title: 'On time, every time', text: 'Book a slot and we keep it. No long waiting on a bench.' },
];

// Photo slots: add a `src` (e.g. '/photos/cut-1.jpg') to show a real photo.
export type Photo = { src?: string; alt: string; label: string; cat: 'cuts' | 'colour' | 'spa' | 'studio'; tone: number };
// Sample photos: free-licence Unsplash images, to be replaced with the salon's own.
const u = (id: string, w = 1000) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

export const gallery: Photo[] = [
  { src: u('1582771498000-8ad44e6c84db'), alt: "Men's haircut at the barber chair", label: 'Fade & line-up', cat: 'cuts', tone: 0 },
  { src: u('1605980766335-d3a41c7332a1'), alt: 'Blonde colour result', label: 'Honey blonde', cat: 'colour', tone: 1 },
  { src: u('1717160675643-53a7a2ebaa9f'), alt: 'Hair wash and scalp massage at the basin', label: 'Scalp ritual', cat: 'spa', tone: 2 },
  { src: u('1792523227995-9ac04cf1d94d'), alt: 'Barber chairs inside the salon', label: 'The studio', cat: 'studio', tone: 3 },
  { src: u('1634449571010-02389ed0f9b0'), alt: 'Stylist cutting a woman’s hair', label: 'Soft layers', cat: 'cuts', tone: 1 },
  { src: u('1629397685944-7073f5589754'), alt: 'Stylist curling a client’s hair', label: 'Curls & styling', cat: 'colour', tone: 0 },
  { src: u('1632345031435-8727f6897d53'), alt: 'Manicure in progress', label: 'Nails & care', cat: 'spa', tone: 3 },
  { src: u('1599011176306-4a96f1516d4d'), alt: 'Barber trimming a beard with scissors', label: 'Beard trim', cat: 'cuts', tone: 2 },
];

export const heroPhoto: Photo = { src: u('1647140655214-e4a2d914971f', 1200), alt: 'Barber cutting a client’s hair', label: 'At work', cat: 'studio', tone: 0 };
export const aboutPhoto: Photo = { src: u('1648313143853-aa913f6ad44a', 1200), alt: 'Client relaxing during a hair wash', label: 'Wash & massage', cat: 'spa', tone: 2 };

export const faqs = [
  { q: 'Do I need an appointment?', a: 'Appointments are recommended so we can keep your slot. Walk-ins are welcome when a chair is free. Send us a WhatsApp to check.' },
  { q: 'Can you cut my hair type?', a: 'Yes. We work with straight, fine, wavy, curly and coily hair, and many of our clients are visitors and expats looking for a reliable cut.' },
  { q: 'How do I pay?', a: 'Card, debit card or tap-to-pay on your phone. Cash in Rwandan francs is fine too.' },
  { q: 'How much does colour cost?', a: 'Colour depends on hair length and thickness. The prices above are starting points; we confirm the exact price in a free consultation before we start.' },
  { q: 'Do you cut children’s hair?', a: 'Yes, kids are very welcome. A kids’ cut takes about 30 minutes.' },
  { q: 'What if I need to change my booking?', a: 'No problem. Message us at least 3 hours before your slot and we will move it.' },
];

export const locations = [
  { name: 'Kisimenti Studio', addr: '33 KG 267 St, Kisimenti', status: 'open' as const },
  { name: 'City Centre · Car-Free Zone', addr: "Men's salon & ladies' beauty parlour", status: 'soon' as const },
];

export const formatRwf = (n: number) => 'RWF ' + n.toLocaleString('en-US');
