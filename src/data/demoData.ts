import {
  Address,
  Category,
  Coupon,
  CustomizationOption,
  Dish,
  Offer,
  Order,
  Restaurant,
  Review,
} from '../types';

export const HERO_BANNER = {
  title: 'A little treat makes every day better.',
  subtitle: 'Discover delicious meals from your favourite restaurants.',
  cta: 'Explore food',
  badge: 'EDITORIAL SELECTION',
  image:
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=85',
};

export const TRACKING_STAGES = [
  {
    key: 'placed',
    title: 'Order placed',
    subtitle: 'We have received your order and sent it to the kitchen.',
    time: '1:05 PM',
  },
  {
    key: 'accepted',
    title: 'Restaurant accepted',
    subtitle: 'The chef has confirmed your order and started prep.',
    time: '1:07 PM',
  },
  {
    key: 'preparing',
    title: 'Food preparation',
    subtitle: 'Fresh ingredients are being plated with care.',
    time: '1:12 PM',
  },
  {
    key: 'picked_up',
    title: 'Picked up',
    subtitle: 'Your delivery partner has collected your warm order.',
    time: '1:20 PM',
  },
  {
    key: 'out_for_delivery',
    title: 'Out for delivery',
    subtitle: 'On the way to your doorstep in Tiruppur.',
    time: '1:24 PM',
  },
  {
    key: 'delivered',
    title: 'Delivered',
    subtitle: 'Enjoy your meal! Rate your experience anytime.',
    time: '1:30 PM',
  },
] as const;

export const CATEGORIES: Category[] = [
  {
    id: 'cat-pizza',
    name: 'Pizza',
    image:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
    dishCount: 14,
    tagline: 'Wood-fired & artisanal',
  },
  {
    id: 'cat-burgers',
    name: 'Burgers',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    dishCount: 11,
    tagline: 'Brioche & smashed patties',
  },
  {
    id: 'cat-biryani',
    name: 'Biryani',
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    dishCount: 9,
    tagline: 'Slow-cooked dum aromatics',
  },
  {
    id: 'cat-south-indian',
    name: 'South Indian',
    image:
      'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=600&q=80',
    dishCount: 16,
    tagline: 'Crisp dosas & filter kaapi',
  },
  {
    id: 'cat-chinese',
    name: 'Chinese',
    image:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80',
    dishCount: 12,
    tagline: 'Wok-tossed & umami',
  },
  {
    id: 'cat-desserts',
    name: 'Desserts',
    image:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80',
    dishCount: 15,
    tagline: 'Patisserie & sweet treats',
  },
  {
    id: 'cat-healthy',
    name: 'Healthy Food',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    dishCount: 10,
    tagline: 'Farm-fresh harvest bowls',
  },
  {
    id: 'cat-beverages',
    name: 'Beverages',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
    dishCount: 13,
    tagline: 'Cold brews & smoothies',
  },
  {
    id: 'cat-bakery',
    name: 'Bakery',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    dishCount: 8,
    tagline: 'Warm croissants & sourdough',
  },
  {
    id: 'cat-fast-food',
    name: 'Fast Food',
    image:
      'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=600&q=80',
    dishCount: 12,
    tagline: 'Crisp bites & comfort plates',
  },
];

const makeReviews = (restaurantKey: string, dishA: string, dishB: string): Review[] => [
  {
    id: `${restaurantKey}-rev-1`,
    author: 'Priya Sundaram',
    avatarInitials: 'PS',
    rating: 5.0,
    date: '2 days ago',
    comment: `Absolutely loved the ${dishA}. Arrived piping hot with thoughtful eco-friendly packaging.`,
    orderedItem: dishA,
  },
  {
    id: `${restaurantKey}-rev-2`,
    author: 'Karthik Raman',
    avatarInitials: 'KR',
    rating: 4.8,
    date: '5 days ago',
    comment: `Balanced flavours and generous portions. The ${dishB} is easily my weekend staple in Tiruppur.`,
    orderedItem: dishB,
  },
  {
    id: `${restaurantKey}-rev-3`,
    author: 'Ananya Menon',
    avatarInitials: 'AM',
    rating: 4.9,
    date: '1 week ago',
    comment: 'Consistently fresh and beautifully plated even for delivery. Zero spills and super quick.',
    orderedItem: dishA,
  },
  {
    id: `${restaurantKey}-rev-4`,
    author: 'Vikram Dev',
    avatarInitials: 'VD',
    rating: 4.5,
    date: '2 weeks ago',
    comment: `Great attention to spice levels when I added special instructions. ${dishB} hit the spot.`,
    orderedItem: dishB,
  },
  {
    id: `${restaurantKey}-rev-5`,
    author: 'Meera Krishnan',
    avatarInitials: 'MK',
    rating: 4.7,
    date: '3 weeks ago',
    comment: 'Premium café quality right at home. Worth every rupee and always delivered on time.',
    orderedItem: dishA,
  },
];

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'rest-urban-spoon',
    name: 'The Urban Spoon',
    rating: 4.8,
    reviewCount: 428,
    deliveryTime: '25 min',
    deliveryMinutes: 25,
    priceForTwo: 250,
    deliveryFee: 25,
    minOrder: 149,
    cuisine: ['Modern Bistro', 'Burgers', 'Indian', 'Beverages'],
    categories: ['Burgers', 'Indian', 'Fast Food', 'Beverages'],
    offerBadge: '20% OFF up to ₹150',
    coverImage:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=85',
    address: 'Avinashi Road, Tiruppur',
    distance: '1.8 km',
    description:
      'Contemporary all-day bistro pairing slow-simmered Indian classics with craft burgers and specialty cold brews.',
    isTrending: true,
    isPopularNearYou: true,
    reviews: makeReviews('urban', 'Paneer Butter Masala', 'Double Cheese Burger'),
  },
  {
    id: 'rest-madras-kitchen',
    name: 'Madras Kitchen',
    rating: 4.6,
    reviewCount: 312,
    deliveryTime: '30 min',
    deliveryMinutes: 30,
    priceForTwo: 180,
    deliveryFee: 20,
    minOrder: 99,
    cuisine: ['South Indian', 'Chettinad', 'Filter Coffee'],
    categories: ['South Indian', 'Beverages'],
    offerBadge: '₹50 OFF on ₹199+',
    coverImage:
      'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1100&q=85',
    address: 'Kumaran Road, Tiruppur',
    distance: '2.1 km',
    description:
      'Heritage Tamil hospitality serving crisp ghee roast dosas, aromatic Chettinad curries, and brass-tumbler filter kaapi.',
    isTrending: true,
    isPopularNearYou: true,
    reviews: makeReviews('madras', 'Ghee Roast Masala Dosa', 'Chettinad Pepper Chicken'),
  },
  {
    id: 'rest-pizza-atelier',
    name: 'Pizza Atelier',
    rating: 4.7,
    reviewCount: 519,
    deliveryTime: '35 min',
    deliveryMinutes: 35,
    priceForTwo: 350,
    deliveryFee: 30,
    minOrder: 199,
    cuisine: ['Artisan Pizza', 'Italian', 'Wood-Fired'],
    categories: ['Pizza', 'Bakery', 'Fast Food'],
    offerBadge: 'Free Delivery above ₹299',
    coverImage:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1100&q=85',
    address: 'PN Road, Tiruppur',
    distance: '2.9 km',
    description:
      '48-hour cold-fermented sourdough crusts charred in a stone deck oven with San Marzano tomatoes and fresh burrata.',
    isTrending: true,
    isPopularNearYou: false,
    reviews: makeReviews('atelier', 'Margherita Pizza', 'Four Cheese Pizza'),
  },
  {
    id: 'rest-biryani-house',
    name: 'Biryani House',
    rating: 4.5,
    reviewCount: 640,
    deliveryTime: '25 min',
    deliveryMinutes: 25,
    priceForTwo: 220,
    deliveryFee: 25,
    minOrder: 149,
    cuisine: ['Biryani', 'Mughlai', 'North Indian'],
    categories: ['Biryani', 'Indian'],
    offerBadge: 'Flat 15% OFF',
    coverImage:
      'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1100&q=85',
    address: 'Palladam Road, Tiruppur',
    distance: '1.5 km',
    description:
      'Royal copper-handi dum biryanis layered with saffron-infused seeraga samba & basmati rice, mint, and caramelized onions.',
    isTrending: false,
    isPopularNearYou: true,
    reviews: makeReviews('biryani', 'Chicken Biryani', 'Veg Dum Biryani'),
  },
  {
    id: 'rest-green-bowl',
    name: 'Green Bowl Co.',
    rating: 4.9,
    reviewCount: 287,
    deliveryTime: '20 min',
    deliveryMinutes: 20,
    priceForTwo: 200,
    deliveryFee: 15,
    minOrder: 129,
    cuisine: ['Healthy', 'Salads', 'Smoothies'],
    categories: ['Healthy Food', 'Beverages'],
    offerBadge: '10% OFF Healthy Picks',
    coverImage:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1100&q=85',
    address: 'College Road, Tiruppur',
    distance: '1.2 km',
    description:
      'Nutritionist-crafted grain bowls, cold-pressed smoothies, and bright seasonal dressings sourced from Nilgiri farms.',
    isTrending: true,
    isPopularNearYou: true,
    isVegOnly: false,
    reviews: makeReviews('green', 'Mediterranean Quinoa Bowl', 'Mango Smoothie'),
  },
  {
    id: 'rest-sweet-theory',
    name: 'Sweet Theory',
    rating: 4.7,
    reviewCount: 374,
    deliveryTime: '30 min',
    deliveryMinutes: 30,
    priceForTwo: 150,
    deliveryFee: 20,
    minOrder: 99,
    cuisine: ['Patisserie', 'Desserts', 'Bakery'],
    categories: ['Desserts', 'Bakery', 'Beverages'],
    offerBadge: 'Buy 2 Get 15% OFF',
    coverImage:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1100&q=85',
    address: 'Rayapuram, Tiruppur',
    distance: '2.4 km',
    description:
      'Small-batch European patisserie crafting velvety cheesecakes, single-origin chocolate brownies, and classic Italian tiramisu.',
    isTrending: true,
    isPopularNearYou: false,
    isVegOnly: true,
    reviews: makeReviews('sweet', 'Tiramisu', 'Blueberry Cheesecake'),
  },
  {
    id: 'rest-wok-and-roll',
    name: 'Wok & Roll',
    rating: 4.6,
    reviewCount: 298,
    deliveryTime: '28 min',
    deliveryMinutes: 28,
    priceForTwo: 240,
    deliveryFee: 25,
    minOrder: 149,
    cuisine: ['Chinese', 'Pan-Asian', 'Dim Sum'],
    categories: ['Chinese', 'Fast Food'],
    offerBadge: '₹60 OFF above ₹299',
    coverImage:
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1100&q=85',
    address: 'Kangayam Road, Tiruppur',
    distance: '2.6 km',
    description:
      'High-flame wok-tossed noodles, hand-folded dim sum baskets, and fiery Schezwan small plates with house chilli oil.',
    isTrending: false,
    isPopularNearYou: true,
    reviews: makeReviews('wok', 'Schezwan Hakka Noodles', 'Crispy Chilli Paneer'),
  },
  {
    id: 'rest-breakfast-club',
    name: 'The Breakfast Club',
    rating: 4.8,
    reviewCount: 256,
    deliveryTime: '20 min',
    deliveryMinutes: 20,
    priceForTwo: 180,
    deliveryFee: 15,
    minOrder: 99,
    cuisine: ['Cafe', 'Bakery', 'Artisan Coffee'],
    categories: ['Bakery', 'Healthy Food', 'Beverages'],
    offerBadge: 'Morning Brew Combo',
    coverImage:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1100&q=85',
    address: 'Valayankadu, Tiruppur',
    distance: '1.1 km',
    description:
      'Sunlit neighbourhood café baking flaky butter croissants, sourdough tartines, and velvety iced specialty coffees.',
    isTrending: false,
    isPopularNearYou: true,
    isVegOnly: true,
    reviews: makeReviews('breakfast', 'Almond Butter Croissant', 'Cold Coffee'),
  },
];

const STANDARD_CUSTOMIZATIONS: CustomizationOption[] = [
  { id: 'cust-cheese', name: 'Extra cheese', price: 30, category: 'addon' },
  { id: 'cust-sauce', name: 'Extra sauce', price: 20, category: 'addon' },
  { id: 'cust-toppings', name: 'Extra toppings', price: 40, category: 'addon' },
];

const BIRYANI_CUSTOMIZATIONS: CustomizationOption[] = [
  { id: 'cust-raita', name: 'Extra burhani raita', price: 25, category: 'addon' },
  { id: 'cust-salan', name: 'Extra mirchi ka salan', price: 30, category: 'addon' },
  { id: 'cust-egg', name: 'Roasted masala egg', price: 35, category: 'addon' },
];

const DESSERT_CUSTOMIZATIONS: CustomizationOption[] = [
  { id: 'cust-gelato', name: 'Vanilla bean gelato scoop', price: 45, category: 'addon' },
  { id: 'cust-fudge', name: 'Warm Belgian fudge drizzle', price: 30, category: 'addon' },
  { id: 'cust-nuts', name: 'Toasted hazelnuts', price: 35, category: 'addon' },
];

const BEVERAGE_CUSTOMIZATIONS: CustomizationOption[] = [
  { id: 'cust-oat', name: 'Oat milk upgrade', price: 30, category: 'addon' },
  { id: 'cust-whip', name: 'Whipped cream crown', price: 25, category: 'addon' },
  { id: 'cust-espresso', name: 'Extra espresso shot', price: 40, category: 'addon' },
];

export const DISHES: Dish[] = [
  // PIZZA (4)
  {
    id: 'dish-margherita',
    restaurantId: 'rest-pizza-atelier',
    restaurantName: 'Pizza Atelier',
    name: 'Margherita Pizza',
    description:
      'Hand-stretched sourdough base layered with crushed San Marzano tomatoes, fresh mozzarella di bufala, and sweet basil.',
    price: 199,
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=85',
    category: 'Pizza',
    isVeg: true,
    rating: 4.8,
    prepTime: '20 min',
    calories: '540 kcal',
    isPopular: true,
    isRecommended: true,
    isRecentlyOrdered: true,
    customizations: STANDARD_CUSTOMIZATIONS,
  },
  {
    id: 'dish-farmhouse',
    restaurantId: 'rest-pizza-atelier',
    restaurantName: 'Pizza Atelier',
    name: 'Farmhouse Pizza',
    description:
      'Roasted bell peppers, caramelized onions, cremini mushrooms, sweet corn, and oregano over tangy marinara.',
    price: 299,
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=85',
    category: 'Pizza',
    isVeg: true,
    rating: 4.7,
    prepTime: '22 min',
    calories: '620 kcal',
    isPopular: true,
    customizations: STANDARD_CUSTOMIZATIONS,
  },
  {
    id: 'dish-peri-peri-paneer',
    restaurantId: 'rest-pizza-atelier',
    restaurantName: 'Pizza Atelier',
    name: 'Peri Peri Paneer Pizza',
    description:
      'Char-grilled cottage cheese tossed in smoky peri-peri glaze with red paprika, pickled jalapenos, and mozzarella.',
    price: 329,
    image:
      'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=85',
    category: 'Pizza',
    isVeg: true,
    rating: 4.9,
    prepTime: '24 min',
    calories: '680 kcal',
    isRecommended: true,
    isTodaysSpecial: true,
    customizations: STANDARD_CUSTOMIZATIONS,
  },
  {
    id: 'dish-four-cheese',
    restaurantId: 'rest-pizza-atelier',
    restaurantName: 'Pizza Atelier',
    name: 'Four Cheese Pizza',
    description:
      'Velvety blend of aged parmesan, smoked scamorza, creamy cheddar, and fresh mozzarella finished with thyme oil.',
    price: 359,
    image:
      'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=85',
    category: 'Pizza',
    isVeg: true,
    rating: 4.8,
    prepTime: '24 min',
    calories: '710 kcal',
    isPopular: true,
    customizations: STANDARD_CUSTOMIZATIONS,
  },

  // BURGERS (3)
  {
    id: 'dish-classic-veg-burger',
    restaurantId: 'rest-urban-spoon',
    restaurantName: 'The Urban Spoon',
    name: 'Classic Veg Burger',
    description:
      'Crisp herb-spiced garden patty, butter lettuce, heirloom tomato, pickled gherkins, and house aioli in a toasted brioche.',
    price: 129,
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=85',
    category: 'Burgers',
    isVeg: true,
    rating: 4.6,
    prepTime: '15 min',
    calories: '460 kcal',
    isPopular: true,
    customizations: STANDARD_CUSTOMIZATIONS,
  },
  {
    id: 'dish-crispy-paneer-burger',
    restaurantId: 'rest-urban-spoon',
    restaurantName: 'The Urban Spoon',
    name: 'Crispy Paneer Burger',
    description:
      'Golden panko-crusted paneer slab glazed with smoky chipotle mayo, crunchy slaw, and melted cheddar.',
    price: 179,
    image:
      'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=800&q=85',
    category: 'Burgers',
    isVeg: true,
    rating: 4.8,
    prepTime: '18 min',
    calories: '550 kcal',
    isRecommended: true,
    isRecentlyOrdered: true,
    customizations: STANDARD_CUSTOMIZATIONS,
  },
  {
    id: 'dish-double-cheese-burger',
    restaurantId: 'rest-urban-spoon',
    restaurantName: 'The Urban Spoon',
    name: 'Double Cheese Burger',
    description:
      'Double flame-seared juicy patties stacked with aged cheddar slices, caramelized onions, and truffle mustard glaze.',
    price: 219,
    image:
      'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=85',
    category: 'Burgers',
    isVeg: false,
    rating: 4.9,
    prepTime: '18 min',
    calories: '690 kcal',
    isPopular: true,
    isRecommended: true,
    customizations: STANDARD_CUSTOMIZATIONS,
  },

  // INDIAN & BIRYANI (4)
  {
    id: 'dish-chicken-biryani',
    restaurantId: 'rest-biryani-house',
    restaurantName: 'Biryani House',
    name: 'Chicken Biryani',
    description:
      'Fragrant saffron basmati rice slow-cooked on dum with tender spiced chicken, mint leaves, and crispy birista.',
    price: 249,
    image:
      'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=85',
    category: 'Biryani',
    isVeg: false,
    rating: 4.8,
    prepTime: '22 min',
    calories: '640 kcal',
    isPopular: true,
    isRecommended: true,
    isTodaysSpecial: true,
    isRecentlyOrdered: true,
    customizations: BIRYANI_CUSTOMIZATIONS,
  },
  {
    id: 'dish-veg-dum-biryani',
    restaurantId: 'rest-biryani-house',
    restaurantName: 'Biryani House',
    name: 'Veg Dum Biryani',
    description:
      'Seasonal vegetables and paneer cubes layered with aromatic long-grain rice, whole garam masala, and rose water.',
    price: 179,
    image:
      'https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=800&q=85',
    category: 'Biryani',
    isVeg: true,
    rating: 4.6,
    prepTime: '20 min',
    calories: '510 kcal',
    isPopular: true,
    customizations: BIRYANI_CUSTOMIZATIONS,
  },
  {
    id: 'dish-paneer-butter-masala',
    restaurantId: 'rest-urban-spoon',
    restaurantName: 'The Urban Spoon',
    name: 'Paneer Butter Masala',
    description:
      'Velvety tomato-cashew makhani gravy simmered with soft malai paneer, kasuri methi, and cultured butter.',
    price: 199,
    image:
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=85',
    category: 'Biryani',
    isVeg: true,
    rating: 4.9,
    prepTime: '20 min',
    calories: '490 kcal',
    isPopular: true,
    isRecommended: true,
    customizations: STANDARD_CUSTOMIZATIONS,
  },
  {
    id: 'dish-butter-naan',
    restaurantId: 'rest-urban-spoon',
    restaurantName: 'The Urban Spoon',
    name: 'Butter Naan',
    description:
      'Blistered tandoor-baked flatbread brushed generously with clarified garlic-herb butter.',
    price: 45,
    image:
      'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=85',
    category: 'Bakery',
    isVeg: true,
    rating: 4.7,
    prepTime: '10 min',
    calories: '240 kcal',
    customizations: [
      { id: 'cust-garlic', name: 'Roasted garlic topping', price: 15, category: 'addon' },
      { id: 'cust-extra-butter', name: 'Extra cultured butter', price: 15, category: 'addon' },
    ],
  },

  // DESSERTS (3)
  {
    id: 'dish-chocolate-brownie',
    restaurantId: 'rest-sweet-theory',
    restaurantName: 'Sweet Theory',
    name: 'Chocolate Brownie',
    description:
      'Fudgy 70% Belgian dark chocolate brownie with a crackly top, sea salt flakes, and warm ganache.',
    price: 119,
    image:
      'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=800&q=85',
    category: 'Desserts',
    isVeg: true,
    rating: 4.8,
    prepTime: '12 min',
    calories: '380 kcal',
    isPopular: true,
    isRecentlyOrdered: true,
    customizations: DESSERT_CUSTOMIZATIONS,
  },
  {
    id: 'dish-blueberry-cheesecake',
    restaurantId: 'rest-sweet-theory',
    restaurantName: 'Sweet Theory',
    name: 'Blueberry Cheesecake',
    description:
      'Creamy baked Philadelphia cheesecake on a spiced speculoos crust topped with wild blueberry compote.',
    price: 189,
    image:
      'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=85',
    category: 'Desserts',
    isVeg: true,
    rating: 4.9,
    prepTime: '10 min',
    calories: '410 kcal',
    isRecommended: true,
    customizations: DESSERT_CUSTOMIZATIONS,
  },
  {
    id: 'dish-tiramisu',
    restaurantId: 'rest-sweet-theory',
    restaurantName: 'Sweet Theory',
    name: 'Tiramisu',
    description:
      'Espresso-soaked savoiardi layered with whipped mascarpone mousse and dusted with Dutch-process cocoa.',
    price: 199,
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=85',
    category: 'Desserts',
    isVeg: true,
    rating: 4.9,
    prepTime: '10 min',
    calories: '390 kcal',
    isPopular: true,
    isTodaysSpecial: true,
    customizations: DESSERT_CUSTOMIZATIONS,
  },

  // BEVERAGES (3)
  {
    id: 'dish-cold-coffee',
    restaurantId: 'rest-breakfast-club',
    restaurantName: 'The Breakfast Club',
    name: 'Cold Coffee',
    description:
      'Single-estate Chikmagalur cold brew shaken with velvety milk, raw cane sugar, and micro-foam.',
    price: 99,
    image:
      'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=85',
    category: 'Beverages',
    isVeg: true,
    rating: 4.8,
    prepTime: '8 min',
    calories: '180 kcal',
    isPopular: true,
    isRecentlyOrdered: true,
    customizations: BEVERAGE_CUSTOMIZATIONS,
  },
  {
    id: 'dish-mango-smoothie',
    restaurantId: 'rest-green-bowl',
    restaurantName: 'Green Bowl Co.',
    name: 'Mango Smoothie',
    description:
      'Alphonso mango blended with Greek yogurt, organic honey, and a whisper of green cardamom.',
    price: 129,
    image:
      'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=85',
    category: 'Beverages',
    isVeg: true,
    rating: 4.9,
    prepTime: '8 min',
    calories: '210 kcal',
    isRecommended: true,
    customizations: BEVERAGE_CUSTOMIZATIONS,
  },
  {
    id: 'dish-strawberry-milkshake',
    restaurantId: 'rest-sweet-theory',
    restaurantName: 'Sweet Theory',
    name: 'Strawberry Milkshake',
    description:
      'Mahabaleshwar strawberries macerated and spun with artisanal vanilla bean ice cream.',
    price: 149,
    image:
      'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=85',
    category: 'Beverages',
    isVeg: true,
    rating: 4.7,
    prepTime: '8 min',
    calories: '310 kcal',
    customizations: BEVERAGE_CUSTOMIZATIONS,
  },

  // SOUTH INDIAN (3)
  {
    id: 'dish-ghee-roast-dosa',
    restaurantId: 'rest-madras-kitchen',
    restaurantName: 'Madras Kitchen',
    name: 'Ghee Roast Masala Dosa',
    description:
      'Paper-crisp fermented crepe roasted in pure farm ghee, stuffed with spiced potato masala and served with 3 chutneys.',
    price: 149,
    image:
      'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=85',
    category: 'South Indian',
    isVeg: true,
    rating: 4.8,
    prepTime: '15 min',
    calories: '390 kcal',
    isPopular: true,
    isRecommended: true,
    customizations: [
      { id: 'cust-podi', name: 'Idli milagai podi dust', price: 20, category: 'addon' },
      { id: 'cust-ghee', name: 'Extra farm ghee', price: 25, category: 'addon' },
    ],
  },
  {
    id: 'dish-chettinad-chicken',
    restaurantId: 'rest-madras-kitchen',
    restaurantName: 'Madras Kitchen',
    name: 'Chettinad Pepper Chicken',
    description:
      'Stone-ground Tellicherry black pepper, curry leaves, and shallots slow-roasted with succulent chicken morsels.',
    price: 269,
    image:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=85',
    category: 'South Indian',
    isVeg: false,
    rating: 4.7,
    prepTime: '22 min',
    calories: '480 kcal',
    isPopular: true,
    customizations: STANDARD_CUSTOMIZATIONS,
  },
  {
    id: 'dish-filter-coffee-vada',
    restaurantId: 'rest-madras-kitchen',
    restaurantName: 'Madras Kitchen',
    name: 'Medu Vada & Filter Kaapi',
    description:
      'Two golden crisp lentil doughnuts with tiffin sambar paired with frothy Kumbakonam degree filter coffee.',
    price: 119,
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=85',
    category: 'South Indian',
    isVeg: true,
    rating: 4.6,
    prepTime: '12 min',
    calories: '320 kcal',
    customizations: [
      { id: 'cust-chutney', name: 'Extra coconut chutney', price: 15, category: 'addon' },
    ],
  },

  // CHINESE (3)
  {
    id: 'dish-hakka-noodles',
    restaurantId: 'rest-wok-and-roll',
    restaurantName: 'Wok & Roll',
    name: 'Schezwan Hakka Noodles',
    description:
      'Smoky wok-tossed thin noodles with julienned bell peppers, bok choy, spring onions, and house Schezwan oil.',
    price: 189,
    image:
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=85',
    category: 'Chinese',
    isVeg: true,
    rating: 4.7,
    prepTime: '18 min',
    calories: '510 kcal',
    isPopular: true,
    customizations: STANDARD_CUSTOMIZATIONS,
  },
  {
    id: 'dish-chilli-paneer',
    restaurantId: 'rest-wok-and-roll',
    restaurantName: 'Wok & Roll',
    name: 'Crispy Chilli Paneer',
    description:
      'Velvety cottage cheese cubes tossed in dark soy, burnt garlic, green chillies, and toasted sesame.',
    price: 219,
    image:
      'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=85',
    category: 'Chinese',
    isVeg: true,
    rating: 4.6,
    prepTime: '18 min',
    calories: '470 kcal',
    isRecommended: true,
    customizations: STANDARD_CUSTOMIZATIONS,
  },
  {
    id: 'dish-dim-sum',
    restaurantId: 'rest-wok-and-roll',
    restaurantName: 'Wok & Roll',
    name: 'Steamed Dim Sum Platter',
    description:
      'Six translucent hand-pleated dumplings filled with shiitake mushroom, water chestnut, and ginger soy dip.',
    price: 239,
    image:
      'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=800&q=85',
    category: 'Chinese',
    isVeg: true,
    rating: 4.8,
    prepTime: '20 min',
    calories: '340 kcal',
    isPopular: true,
    customizations: [
      { id: 'cust-chilli-oil', name: 'Crispy chilli oil jar', price: 30, category: 'addon' },
    ],
  },

  // HEALTHY FOOD (3)
  {
    id: 'dish-quinoa-bowl',
    restaurantId: 'rest-green-bowl',
    restaurantName: 'Green Bowl Co.',
    name: 'Mediterranean Quinoa Bowl',
    description:
      'Tri-colour quinoa, roasted sweet potato, whipped hummus, cherry tomatoes, Kalamata olives, and lemon-tahini dressing.',
    price: 249,
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=85',
    category: 'Healthy Food',
    isVeg: true,
    rating: 4.9,
    prepTime: '15 min',
    calories: '420 kcal',
    isPopular: true,
    isRecommended: true,
    isTodaysSpecial: true,
    customizations: [
      { id: 'cust-avocado', name: 'Sliced Hass avocado', price: 50, category: 'addon' },
      { id: 'cust-feta', name: 'Crumbled Greek feta', price: 40, category: 'addon' },
    ],
  },
  {
    id: 'dish-avocado-toast',
    restaurantId: 'rest-breakfast-club',
    restaurantName: 'The Breakfast Club',
    name: 'Avocado Sourdough Toast',
    description:
      'Country sourdough topped with smashed lime avocado, microgreens, toasted pumpkin seeds, and Aleppo chilli.',
    price: 219,
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=85',
    category: 'Healthy Food',
    isVeg: true,
    rating: 4.8,
    prepTime: '12 min',
    calories: '360 kcal',
    isPopular: true,
    customizations: [
      { id: 'cust-poached', name: 'Soft poached egg', price: 35, category: 'addon' },
      { id: 'cust-feta-2', name: 'Whipped feta', price: 40, category: 'addon' },
    ],
  },
  {
    id: 'dish-herb-chicken-salad',
    restaurantId: 'rest-green-bowl',
    restaurantName: 'Green Bowl Co.',
    name: 'Grilled Herb Chicken Salad',
    description:
      'Rosemary-marinated grilled chicken breast over baby arugula, charred corn, parmesan shavings, and balsamic glaze.',
    price: 259,
    image:
      'https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=800&q=85',
    category: 'Healthy Food',
    isVeg: false,
    rating: 4.9,
    prepTime: '16 min',
    calories: '390 kcal',
    customizations: STANDARD_CUSTOMIZATIONS,
  },

  // BAKERY & FAST FOOD (2)
  {
    id: 'dish-almond-croissant',
    restaurantId: 'rest-breakfast-club',
    restaurantName: 'The Breakfast Club',
    name: 'Almond Butter Croissant',
    description:
      'Twice-baked French laminated pastry filled with roasted almond frangipane and crowned with toasted flaked almonds.',
    price: 139,
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85',
    category: 'Bakery',
    isVeg: true,
    rating: 4.9,
    prepTime: '10 min',
    calories: '340 kcal',
    isPopular: true,
    isRecommended: true,
    customizations: DESSERT_CUSTOMIZATIONS,
  },
  {
    id: 'dish-truffle-fries',
    restaurantId: 'rest-urban-spoon',
    restaurantName: 'The Urban Spoon',
    name: 'Truffle Parmesan Fries',
    description:
      'Hand-cut skin-on potatoes fried crisp, tossed in white truffle oil, aged parmesan, and fresh rosemary.',
    price: 149,
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=85',
    category: 'Fast Food',
    isVeg: true,
    rating: 4.7,
    prepTime: '12 min',
    calories: '380 kcal',
    isPopular: true,
    customizations: STANDARD_CUSTOMIZATIONS,
  },
];

export const COUPONS: Coupon[] = [
  {
    code: 'CRAVE20',
    title: '20% Off Your Craving',
    description: 'Get 20% instant discount up to ₹150 on orders above ₹199.',
    discountType: 'percent',
    discountValue: 20,
    minOrder: 199,
    maxDiscount: 150,
    badge: 'POPULAR',
  },
  {
    code: 'FIRST50',
    title: 'Flat ₹50 Welcome Treat',
    description: 'Flat ₹50 off on orders above ₹149 across all curated restaurants.',
    discountType: 'flat',
    discountValue: 50,
    minOrder: 149,
    badge: 'WELCOME',
  },
  {
    code: 'FOOD10',
    title: '10% Everyday Savings',
    description: 'Enjoy 10% off up to ₹100 on any order above ₹99.',
    discountType: 'percent',
    discountValue: 10,
    minOrder: 99,
    maxDiscount: 100,
    badge: 'ALL DAY',
  },
];

export const OFFERS: Offer[] = [
  {
    id: 'offer-1',
    title: '20% Off Curated Classics',
    subtitle: 'Apply CRAVE20 on orders above ₹199 for up to ₹150 off.',
    code: 'CRAVE20',
    badge: '20% OFF',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    restaurantName: 'All Partner Kitchens',
    validUntil: 'Valid till 31 Dec',
  },
  {
    id: 'offer-2',
    title: 'Flat ₹50 Off First Feast',
    subtitle: 'Use FIRST50 at checkout on any order above ₹149.',
    code: 'FIRST50',
    badge: '₹50 OFF',
    image:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80',
    restaurantName: 'Pizza Atelier & More',
    validUntil: 'Limited Time',
  },
  {
    id: 'offer-3',
    title: '10% Off Afternoon Cravings',
    subtitle: 'Everyday savings on bowls, burgers, and artisan brews.',
    code: 'FOOD10',
    badge: '10% OFF',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
    restaurantName: 'Green Bowl Co.',
    validUntil: 'Valid Today',
  },
  {
    id: 'offer-4',
    title: 'Sweet Theory Dessert Hour',
    subtitle: 'Pair any cheesecake or tiramisu with 20% off using CRAVE20.',
    code: 'CRAVE20',
    badge: 'PATISSERIE',
    image:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80',
    restaurantName: 'Sweet Theory',
    validUntil: '3 PM – 7 PM',
  },
  {
    id: 'offer-5',
    title: 'Royal Dum Biryani Feast',
    subtitle: 'Flat ₹50 off on fragrant handi biryanis above ₹149.',
    code: 'FIRST50',
    badge: 'BIRYANI',
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80',
    restaurantName: 'Biryani House',
    validUntil: 'Weekend Special',
  },
  {
    id: 'offer-6',
    title: 'Morning Café & Croissant',
    subtitle: '10% off freshly baked croissants & single-origin cold coffee.',
    code: 'FOOD10',
    badge: 'CAFÉ',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    restaurantName: 'The Breakfast Club',
    validUntil: 'All Morning',
  },
];

export const SAMPLE_ADDRESSES: Address[] = [
  {
    id: 'addr-home',
    label: 'Home',
    title: 'Tiruppur, Tamil Nadu',
    street: '42 Kumaran Nagar, Avinashi Road',
    city: 'Tiruppur, Tamil Nadu',
    pincode: '641602',
    phone: '+91 98422 41209',
    isDefault: true,
  },
  {
    id: 'addr-work',
    label: 'Work',
    title: 'Studio Loft, PN Road',
    street: '3rd Floor, Cotton Craft Tower, PN Road',
    city: 'Tiruppur, Tamil Nadu',
    pincode: '641603',
    phone: '+91 98422 41209',
  },
  {
    id: 'addr-other',
    label: 'Other',
    title: 'Parents Home, College Road',
    street: '18 Lotus Enclave, College Road',
    city: 'Tiruppur, Tamil Nadu',
    pincode: '641602',
    phone: '+91 98422 41209',
  },
];

export const SAMPLE_ORDERS: Order[] = [
  {
    id: 'CRV20261201',
    restaurantId: 'rest-urban-spoon',
    restaurantName: 'The Urban Spoon',
    restaurantImage:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
    items: [
      {
        dishId: 'dish-double-cheese-burger',
        name: 'Double Cheese Burger',
        quantity: 1,
        price: 219,
        image:
          'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=400&q=80',
        customizations: ['Extra cheese'],
      },
      {
        dishId: 'dish-paneer-butter-masala',
        name: 'Paneer Butter Masala',
        quantity: 1,
        price: 199,
        image:
          'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80',
      },
    ],
    itemCount: 2,
    subtotal: 448,
    deliveryFee: 25,
    taxes: 22,
    discount: 37,
    total: 458,
    status: 'active',
    stageIndex: 2,
    estimatedDelivery: '25 minutes',
    deliveryPartner: {
      name: 'Rahul',
      rating: 4.9,
      vehicle: 'TN 39 CX 4821',
      phone: '+91 97890 11234',
    },
    address: '42 Kumaran Nagar, Avinashi Road, Tiruppur',
    paymentMethod: 'UPI',
    placedAt: 'Today, 1:05 PM',
    couponCode: 'FOOD10',
  },
  {
    id: 'CRV20261128',
    restaurantId: 'rest-pizza-atelier',
    restaurantName: 'Pizza Atelier',
    restaurantImage:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
    items: [
      {
        dishId: 'dish-margherita',
        name: 'Margherita Pizza',
        quantity: 1,
        price: 199,
        image:
          'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=400&q=80',
      },
      {
        dishId: 'dish-peri-peri-paneer',
        name: 'Peri Peri Paneer Pizza',
        quantity: 1,
        price: 329,
        image:
          'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=400&q=80',
      },
    ],
    itemCount: 2,
    subtotal: 528,
    deliveryFee: 0,
    taxes: 26,
    discount: 106,
    total: 448,
    status: 'delivered',
    stageIndex: 5,
    estimatedDelivery: 'Delivered in 31 min',
    deliveryPartner: {
      name: 'Arjun',
      rating: 4.8,
      vehicle: 'TN 39 AB 2049',
      phone: '+91 98431 22019',
    },
    address: '42 Kumaran Nagar, Avinashi Road, Tiruppur',
    paymentMethod: 'CARD',
    placedAt: '14 Dec, 8:15 PM',
    couponCode: 'CRAVE20',
  },
  {
    id: 'CRV20261122',
    restaurantId: 'rest-biryani-house',
    restaurantName: 'Biryani House',
    restaurantImage:
      'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80',
    items: [
      {
        dishId: 'dish-chicken-biryani',
        name: 'Chicken Biryani',
        quantity: 2,
        price: 249,
        image:
          'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=400&q=80',
      },
    ],
    itemCount: 2,
    subtotal: 498,
    deliveryFee: 25,
    taxes: 25,
    discount: 50,
    total: 498,
    status: 'delivered',
    stageIndex: 5,
    estimatedDelivery: 'Delivered in 24 min',
    deliveryPartner: {
      name: 'Suresh',
      rating: 4.7,
      vehicle: 'TN 39 DK 7712',
      phone: '+91 98430 88312',
    },
    address: '3rd Floor, Cotton Craft Tower, PN Road, Tiruppur',
    paymentMethod: 'UPI',
    placedAt: '11 Dec, 1:20 PM',
    couponCode: 'FIRST50',
  },
  {
    id: 'CRV20261116',
    restaurantId: 'rest-sweet-theory',
    restaurantName: 'Sweet Theory',
    restaurantImage:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80',
    items: [
      {
        dishId: 'dish-tiramisu',
        name: 'Tiramisu',
        quantity: 1,
        price: 199,
        image:
          'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=400&q=80',
      },
      {
        dishId: 'dish-chocolate-brownie',
        name: 'Chocolate Brownie',
        quantity: 1,
        price: 119,
        image:
          'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=400&q=80',
      },
    ],
    itemCount: 2,
    subtotal: 318,
    deliveryFee: 20,
    taxes: 16,
    discount: 0,
    total: 354,
    status: 'delivered',
    stageIndex: 5,
    estimatedDelivery: 'Delivered in 27 min',
    deliveryPartner: {
      name: 'Deepak',
      rating: 4.9,
      vehicle: 'TN 39 EF 9012',
      phone: '+91 97882 33410',
    },
    address: '42 Kumaran Nagar, Avinashi Road, Tiruppur',
    paymentMethod: 'CARD',
    placedAt: '08 Dec, 5:45 PM',
  },
  {
    id: 'CRV20261109',
    restaurantId: 'rest-green-bowl',
    restaurantName: 'Green Bowl Co.',
    restaurantImage:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    items: [
      {
        dishId: 'dish-quinoa-bowl',
        name: 'Mediterranean Quinoa Bowl',
        quantity: 1,
        price: 249,
        image:
          'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80',
      },
      {
        dishId: 'dish-mango-smoothie',
        name: 'Mango Smoothie',
        quantity: 1,
        price: 129,
        image:
          'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=400&q=80',
      },
    ],
    itemCount: 2,
    subtotal: 378,
    deliveryFee: 15,
    taxes: 19,
    discount: 38,
    total: 374,
    status: 'delivered',
    stageIndex: 5,
    estimatedDelivery: 'Delivered in 19 min',
    deliveryPartner: {
      name: 'Rahul',
      rating: 4.9,
      vehicle: 'TN 39 CX 4821',
      phone: '+91 97890 11234',
    },
    address: '18 Lotus Enclave, College Road, Tiruppur',
    paymentMethod: 'COD',
    placedAt: '04 Dec, 12:30 PM',
    couponCode: 'FOOD10',
  },
];

export const USER_PROFILE = {
  name: 'Alex',
  fullName: 'Alex Karthikeyan',
  email: 'alex.k@cravely.in',
  phone: '+91 98422 41209',
  memberTier: 'Cravely Gold Member',
  rewardPoints: 1240,
  avatarInitials: 'AK',
};
