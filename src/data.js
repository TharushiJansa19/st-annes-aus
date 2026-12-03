import { img } from './images'

// All dummy content lives here – replace with the real business details.
export const business = {
  name: "St Anne's Australia",
  phone: '+61 434 769 125',
  phoneHref: 'tel:+61434769125',
  whatsapp: 'https://wa.me/61434769125',
  email: 'info@stannesaustralia.com.au',
  areas: 'SEQ (South East Queensland)',
  hours: [['Mon – Sun', '7:00am – 6:00pm']],
  abn: 'ABN 12 345 678 901',
}

export const services = [
  { key: 'pressure', title: 'High Pressure Washing', desc: 'Blast away grime, mould and stains from driveways, walls, decks and paving.', color: 'brand' },
  { key: 'soft', title: 'Soft Washing', desc: 'Low-pressure treatment that safely cleans roofs, render and delicate surfaces.', color: 'leaf' },
  { key: 'carpet', title: 'Carpet Cleaning', desc: 'Deep steam extraction that lifts dirt, odours and allergens from the fibres.', color: 'sun' },
  { key: 'strip', title: 'Strip and Seal', desc: 'Old coatings removed and fresh sealer applied for a long-lasting glossy floor.', color: 'brand' },
  { key: 'upholstery', title: 'Upholstery Cleaning', desc: 'Gentle, fabric-safe cleaning for sofas, chairs and mattresses.', color: 'leaf' },
  { key: 'exit', title: 'Exit & Entry Clean', desc: 'Bond-back and move-in cleans done to a checklist agents love.', color: 'sun' },
  { key: 'carpark', title: 'Car Park Cleaning', desc: 'Oil, tyre marks and dirt removed from car parks and loading areas.', color: 'brand' },
  { key: 'window', title: 'Window Cleaning', desc: 'Streak-free glass, frames and tracks, inside and out.', color: 'leaf' },
  { key: 'floor', title: 'Floor Deep Cleaning', desc: 'Machine scrubbing for tile, grout, concrete and hard floors.', color: 'sun' },
]

export const stats = [
  { value: 9000, suffix: '+', label: 'Jobs Completed' },
  { value: 10, suffix: '', label: 'Years Experience' },
  { value: 5, suffix: '★', label: 'Average Rating' },
]

export const reviews = [
  { name: 'Sarah M.', text: 'Our driveway looks brand new! The team was on time, friendly and the price was fair. Highly recommend.' },
  { name: 'James T.', text: 'St Anne\'s handled our exit cleans across six units. Every single one passed inspection first time.' },
  { name: 'Priya K.', text: 'Carpet and window cleaning done overnight so we could open on time. Spotless and professional.' },
  { name: 'Daniel R.', text: 'The car park had years of oil stains. Now it looks fantastic. Will be booking again.' },
]

export const steps = [
  { title: 'Request a Quote', text: 'Tell us what needs cleaning using the form or give us a call.' },
  { title: 'We Clean', text: 'Our trained, insured team arrives on time with all the gear.' },
  { title: 'You Enjoy', text: 'Relax in a spotless space, backed by our satisfaction guarantee.' },
]

// "Our Work in Action" slideshow. Photos come from src/images.js (generated from the /images folder).
// Add an optional `date: 'YYYY-MM-DD'` to a slide to show a date.
export const updates = [
  { id: 1, category: 'High-reach cleaning', image: img['cool-room-wall-washing'], title: 'Cool room deep clean', text: 'Long-reach tools let our crew wash walls and fittings from floor to ceiling.' },
  { id: 2, category: 'Floor care', image: img['warehouse-floor-scrubber-wet'], title: 'Warehouse floor scrubbing', text: 'Commercial scrubbers lift years of grime from concrete in a single pass.' },
  { id: 3, category: 'Car parks', image: img['carpark-ride-on-scrubber'], title: 'Car park cleaning', text: 'Ride-on scrubbers make big sites quick work, with minimal disruption.' },
  { id: 4, category: 'Strip and seal', image: img['floor-polishing-green-classroom'], title: 'Classroom floor restored', text: 'From a tired floor to a glossy, sealed finish that lasts.' },
  { id: 5, category: 'Pressure washing', image: img['pressure-washing-walkway'], title: 'Walkways, paths and paving', text: 'Surface cleaners strip back dirt and stains on large outdoor areas.' },
  { id: 6, category: 'Soft washing', image: img['shade-sail-cleaning'], title: 'Shade sails and delicate surfaces', text: 'Gentle cleaning that protects surfaces while removing the grime.' },
  { id: 7, category: 'Carpet cleaning', image: img['carpet-cleaning-office'], title: 'Office carpet deep clean', text: 'Hot water extraction lifts dirt and allergens deep from the fibres.' },
]
