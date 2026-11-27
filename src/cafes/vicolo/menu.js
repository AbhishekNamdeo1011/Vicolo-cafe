const food = [
  'Soups & consommés', 'Artisanal salads', 'Appetizers & small plates I',
  'Appetizers & small plates II', 'Tandoor & charcoal grill', 'Sushi & maki rolls',
  'Dim sum', 'Bao', 'Wood-fired style pizza', 'Sandwiches & burgers I',
  'Sandwiches & burgers II', 'Artisanal pasta', 'Asian wok & noodles',
  'Chinese appetizers', 'Continental mains & sizzlers I', 'Continental mains & sizzlers II',
  'Indian salads & accompaniments', 'Vegetables & lentils', 'Lentils & legumes',
  'Cottage cheese', 'Indian breads', 'Rice & biryani', 'Waffles', 'Desserts',
]

const beverages = [
  'Signature collection I', 'Iced coffee', 'Signature collection II',
  'Coolers & iced teas', 'Frappes', 'Hot coffee',
]

export default [
  { label: 'Food', pages: food },
  { label: 'Beverages', pages: beverages },
].map(({ label, pages }) => ({
  label,
  pages: pages.map((title, index) => ({
    title, src: '/assets/vicolo/' + label.toLowerCase() + '-' + (index + 1) + '.jpg',
  })),
}))
