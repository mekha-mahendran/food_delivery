export interface Category {
  id: string;
  name: string;
  image: string;
  dishCount: number;
  tagline: string;
}

export interface Review {
  id: string;
  author: string;
  avatarInitials: string;
  rating: number;
  date: string;
  comment: string;
  orderedItem: string;
}

export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryMinutes: number;
  priceForTwo: number;
  deliveryFee: number;
  minOrder: number;
  cuisine: string[];
  categories: string[];
  offerBadge: string;
  coverImage: string;
  address: string;
  distance: string;
  description: string;
  isTrending?: boolean;
  isPopularNearYou?: boolean;
  isVegOnly?: boolean;
  reviews: Review[];
}

export interface CustomizationOption {
  id: string;
  name: string;
  price: number;
  category: 'addon' | 'size' | 'spice';
}

export interface Dish {
  id: string;
  restaurantId: string;
  restaurantName: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVeg: boolean;
  rating: number;
  prepTime: string;
  calories?: string;
  isPopular?: boolean;
  isRecommended?: boolean;
  isTodaysSpecial?: boolean;
  isRecentlyOrdered?: boolean;
  customizations: CustomizationOption[];
}

export interface CartItem {
  cartItemId: string;
  dish: Dish;
  quantity: number;
  selectedCustomizations: CustomizationOption[];
  specialInstructions: string;
}

export interface Coupon {
  code: string;
  title: string;
  description: string;
  discountType: 'percent' | 'flat';
  discountValue: number;
  minOrder: number;
  maxDiscount?: number;
  badge: string;
}

export interface Offer {
  id: string;
  title: string;
  subtitle: string;
  code: string;
  badge: string;
  image: string;
  restaurantName?: string;
  validUntil: string;
}

export interface Address {
  id: string;
  label: 'Home' | 'Work' | 'Other';
  title: string;
  street: string;
  city: string;
  pincode: string;
  phone: string;
  isDefault?: boolean;
}

export type OrderStageIndex = 0 | 1 | 2 | 3 | 4 | 5;

export interface OrderItemSummary {
  dishId: string;
  name: string;
  quantity: number;
  price: number;
  image: string;
  customizations?: string[];
}

export interface Order {
  id: string;
  restaurantId: string;
  restaurantName: string;
  restaurantImage: string;
  items: OrderItemSummary[];
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  taxes: number;
  discount: number;
  total: number;
  status: 'active' | 'delivered';
  stageIndex: OrderStageIndex;
  estimatedDelivery: string;
  deliveryPartner: {
    name: string;
    rating: number;
    vehicle: string;
    phone: string;
  };
  address: string;
  paymentMethod: PaymentMethodType;
  placedAt: string;
  couponCode?: string;
}

export type PaymentMethodType = 'UPI' | 'CARD' | 'COD';

export type MainTab = 'Home' | 'Explore' | 'Favourites' | 'Orders' | 'Profile';

export type ActiveScreen =
  | { name: 'Main'; tab: MainTab }
  | { name: 'RestaurantDetail'; restaurantId: string }
  | { name: 'Cart' }
  | { name: 'Checkout' }
  | { name: 'OrderTracking'; orderId: string }
  | { name: 'Offers' };

export interface FilterState {
  minRating: number;
  maxPrice: number | null;
  maxDeliveryMinutes: number | null;
  vegOnly: boolean;
  offersOnly: boolean;
  sortBy: 'popular' | 'rating' | 'deliveryTime' | 'priceLow';
}
