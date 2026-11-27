import menuBooks from './menu.js'

const assets = '/assets/vicolo'
const photo = (number, alt, caption) => ({ src: assets + '/venue-' + number + '.jpg', alt, caption })

// Bhopal venue details and printed menu: district.in/dining/bhopal/vicolo-cafe-gulmohar-colony
// Opening hours and phone: zomato.com/bhopal/vicolo-cafe-gulmohar-colony/info
// Logo: instagram.com/vicolo_bhopal/
export default {
  name: 'Vicolo Cafe', city: 'Bhopal', lang: 'en', currency: '₹', theme: 'vicolo', themeColor: '#a06048',
  meta: {
    title: 'Vicolo Cafe | Menu & tables in Rohit Nagar, Bhopal',
    description: 'Browse the food and drinks menu at Vicolo Cafe on Aakriti Eco City Road in Bhopal. See the dining room, opening hours and directions.',
  },
  navigation: [
    { id: 'about', label: 'The café' }, { id: 'menu', label: 'Menu' },
    { id: 'gallery', label: 'Gallery' }, { id: 'visit', label: 'Visit us' },
  ],
  ui: {
    skip: 'Skip to menu', nav: 'Main navigation', open: 'Menu', close: 'Close',
    find: 'Find us', back: 'Back to top', categories: 'Menu categories', home: 'Home',
  },
  hero: {
    label: 'ROHIT NAGAR, BHOPAL', title: 'Vicolo', accent: 'Cafe',
    description: 'Take a window seat for an iced coffee, or gather around the table for wood-fired style pizza, dim sum and charcoal-grilled paneer.',
    menuLink: 'Explore the menu', visitLink: 'Visit the café',
    ribbon: ['Coffee', 'Food', 'Social'],
  },
  about: {
    label: 'THE CAFÉ', title: 'A table in', accent: 'Rohit Nagar.',
    description: 'Sunlight fills the window-side tables at Vicolo on Aakriti Eco City Road. The menu ranges from sushi and pasta to dal makhani and tandoori breads.',
  },
  images: {
    logo: assets + '/logo.jpg',
    hero: photo(1, 'Mustard chairs and small tables in Vicolo’s sunlit dining room', 'The dining room'),
    about: { src: assets + '/venue-2.jpg', alt: 'A table for two beside the tall café windows' },
    gallery: [
      photo(3, 'Woven pendant lights over the café seating area', 'Under the pendant lights'),
      photo(4, 'A plated dish garnished with a crisp bearing the Vicolo name', 'From the kitchen'),
      photo(5, 'Crisp rolls served with dipping sauce', 'Small plates'),
    ],
  },
  featured: {
    label: 'FROM THE MENU', title: 'At the', accent: 'table.',
    items: [
      { dish: 'Queen Margherita Classico', price: 495, description: 'San Marzano tomato sauce, mozzarella and basil.' },
      { dish: 'Charcoal-Smoked Paneer Tikka', price: 495, description: 'Paneer in a spiced yogurt marinade, grilled in the tandoor.' },
      { dish: 'The Guava Heat', price: 299, description: 'Guava, black pepper and lime with a touch of chilli.' },
    ],
  },
  menu: { label: 'DINE-IN MENU', title: 'Food &', accent: 'drinks.' },
  menuBooks,
  services: {
    label: 'AT VICOLO', title: 'Plan your', accent: 'visit.',
    items: [
      { name: 'Indoor & outdoor seating', description: 'Ask the café about a table indoors or outside when you book.' },
      { name: 'Vegetarian dining', description: 'Choose from tandoori paneer, vegetable bao, pasta and Indian mains.' },
    ],
  },
  gallery: { label: 'PHOTO GALLERY', title: 'Inside', accent: 'Vicolo.' },
  reservations: {
    label: 'TABLE ENQUIRIES', title: 'Book a', accent: 'table.',
    description: 'Call the café with your date, time and group size to check availability.',
    action: 'Call for a table',
  },
  visit: {
    label: 'SALAIYA, BHOPAL', title: 'Find', accent: 'Vicolo.',
    address: ['Aakriti Eco City Road, Rohit Nagar', 'Salaiya, Gulmohar Colony', 'Bhopal, Madhya Pradesh'],
    phone: '+919203756832', phoneDisplay: '+91 92037 56832', hours: 'Daily · 11:30 am to 11:30 pm',
    directionsLabel: 'Get directions', mapTitle: 'Vicolo Cafe, Bhopal on Google Maps',
  },
}
