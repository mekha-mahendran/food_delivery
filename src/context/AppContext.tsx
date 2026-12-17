import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  COUPONS,
  DISHES,
  RESTAURANTS,
  SAMPLE_ADDRESSES,
  SAMPLE_ORDERS,
} from '../data/demoData';
import {
  ActiveScreen,
  Address,
  CartItem,
  Coupon,
  CustomizationOption,
  Dish,
  FilterState,
  MainTab,
  Order,
  OrderStageIndex,
  PaymentMethodType,
} from '../types';
import { storage } from '../utils/storage';

const STORAGE_KEYS = {
  cart: 'cravely_cart_v1',
  favRestaurants: 'cravely_fav_restaurants_v1',
  favDishes: 'cravely_fav_dishes_v1',
  addresses: 'cravely_addresses_v1',
  orders: 'cravely_orders_v1',
  coupon: 'cravely_coupon_v1',
};

const DEFAULT_FILTERS: FilterState = {
  minRating: 0,
  maxPrice: null,
  maxDeliveryMinutes: null,
  vegOnly: false,
  offersOnly: false,
  sortBy: 'popular',
};

interface CartTotals {
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  taxes: number;
  discount: number;
  total: number;
}

interface AppContextValue {
  // Navigation
  screen: ActiveScreen;
  goToTab: (tab: MainTab) => void;
  openRestaurant: (restaurantId: string) => void;
  openCart: () => void;
  openCheckout: () => void;
  openOrderTracking: (orderId: string) => void;
  openOffers: () => void;
  goBack: () => void;

  // Dish detail modal
  selectedDish: Dish | null;
  openDishModal: (dish: Dish) => void;
  closeDishModal: () => void;

  // Location modal
  locationModalOpen: boolean;
  openLocationModal: () => void;
  closeLocationModal: () => void;
  addresses: Address[];
  selectedAddress: Address;
  selectAddress: (addressId: string) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;

  // Search & Filters
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  exploreWithCategory: (categoryName: string) => void;

  // Cart & Coupons
  cart: CartItem[];
  cartTotals: CartTotals;
  appliedCoupon: Coupon | null;
  addToCart: (
    dish: Dish,
    quantity?: number,
    customizations?: CustomizationOption[],
    specialInstructions?: string,
  ) => void;
  updateCartQuantity: (cartItemId: string, delta: number) => void;
  removeCartItem: (cartItemId: string) => void;
  clearCart: () => void;
  applyCouponCode: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  getDishCartQuantity: (dishId: string) => number;
  decrementDishInCart: (dishId: string) => void;

  // Favourites
  favouriteRestaurantIds: string[];
  favouriteDishIds: string[];
  toggleFavouriteRestaurant: (restaurantId: string) => void;
  toggleFavouriteDish: (dishId: string) => void;
  isRestaurantFavourite: (restaurantId: string) => boolean;
  isDishFavourite: (dishId: string) => boolean;

  // Orders & Checkout
  orders: Order[];
  placeOrder: (params: {
    paymentMethod: PaymentMethodType;
    deliveryInstructions: string;
    contactName: string;
    contactPhone: string;
  }) => Order | null;
  advanceOrderStage: (orderId: string) => void;
  reorderPastOrder: (order: Order) => void;

  // Toast feedback
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [history, setHistory] = useState<ActiveScreen[]>([
    { name: 'Main', tab: 'Home' },
  ]);
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [locationModalOpen, setLocationModalOpen] = useState(false);

  const [addresses, setAddresses] = useState<Address[]>(SAMPLE_ADDRESSES);
  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    SAMPLE_ADDRESSES[0].id,
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  const [favouriteRestaurantIds, setFavouriteRestaurantIds] = useState<string[]>([
    'rest-urban-spoon',
    'rest-green-bowl',
  ]);
  const [favouriteDishIds, setFavouriteDishIds] = useState<string[]>([
    'dish-margherita',
    'dish-tiramisu',
    'dish-quinoa-bowl',
  ]);
  const [orders, setOrders] = useState<Order[]>(SAMPLE_ORDERS);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hydratedRef = useRef(false);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  // Hydrate persisted state
  useEffect(() => {
    let mounted = true;
    (async () => {
      const [savedCart, savedFavRests, savedFavDishes, savedAddrs, savedOrders, savedCouponCode] =
        await Promise.all([
          storage.getItem<CartItem[]>(STORAGE_KEYS.cart, []),
          storage.getItem<string[]>(STORAGE_KEYS.favRestaurants, [
            'rest-urban-spoon',
            'rest-green-bowl',
          ]),
          storage.getItem<string[]>(STORAGE_KEYS.favDishes, [
            'dish-margherita',
            'dish-tiramisu',
            'dish-quinoa-bowl',
          ]),
          storage.getItem<Address[]>(STORAGE_KEYS.addresses, SAMPLE_ADDRESSES),
          storage.getItem<Order[]>(STORAGE_KEYS.orders, SAMPLE_ORDERS),
          storage.getItem<string | null>(STORAGE_KEYS.coupon, null),
        ]);

      if (!mounted) {
        return;
      }
      setCart(savedCart);
      setFavouriteRestaurantIds(savedFavRests);
      setFavouriteDishIds(savedFavDishes);
      if (savedAddrs.length > 0) {
        setAddresses(savedAddrs);
      }
      if (savedOrders.length > 0) {
        setOrders(savedOrders);
      }
      if (savedCouponCode) {
        const matched = COUPONS.find(c => c.code === savedCouponCode) ?? null;
        setAppliedCoupon(matched);
      }
      hydratedRef.current = true;
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // Persist changes
  useEffect(() => {
    if (!hydratedRef.current) {
      return;
    }
    storage.setItem(STORAGE_KEYS.cart, cart);
  }, [cart]);

  useEffect(() => {
    if (!hydratedRef.current) {
      return;
    }
    storage.setItem(STORAGE_KEYS.favRestaurants, favouriteRestaurantIds);
  }, [favouriteRestaurantIds]);

  useEffect(() => {
    if (!hydratedRef.current) {
      return;
    }
    storage.setItem(STORAGE_KEYS.favDishes, favouriteDishIds);
  }, [favouriteDishIds]);

  useEffect(() => {
    if (!hydratedRef.current) {
      return;
    }
    storage.setItem(STORAGE_KEYS.addresses, addresses);
  }, [addresses]);

  useEffect(() => {
    if (!hydratedRef.current) {
      return;
    }
    storage.setItem(STORAGE_KEYS.orders, orders);
  }, [orders]);

  useEffect(() => {
    if (!hydratedRef.current) {
      return;
    }
    storage.setItem(STORAGE_KEYS.coupon, appliedCoupon?.code ?? null);
  }, [appliedCoupon]);

  const screen = history[history.length - 1];

  const pushScreen = useCallback((next: ActiveScreen) => {
    setHistory(prev => [...prev, next]);
  }, []);

  const goToTab = useCallback((tab: MainTab) => {
    setHistory([{ name: 'Main', tab }]);
  }, []);

  const openRestaurant = useCallback(
    (restaurantId: string) => {
      pushScreen({ name: 'RestaurantDetail', restaurantId });
    },
    [pushScreen],
  );

  const openCart = useCallback(() => {
    pushScreen({ name: 'Cart' });
  }, [pushScreen]);

  const openCheckout = useCallback(() => {
    pushScreen({ name: 'Checkout' });
  }, [pushScreen]);

  const openOrderTracking = useCallback(
    (orderId: string) => {
      pushScreen({ name: 'OrderTracking', orderId });
    },
    [pushScreen],
  );

  const openOffers = useCallback(() => {
    pushScreen({ name: 'Offers' });
  }, [pushScreen]);

  const goBack = useCallback(() => {
    setHistory(prev =>
      prev.length > 1 ? prev.slice(0, prev.length - 1) : [{ name: 'Main', tab: 'Home' }],
    );
  }, []);

  const exploreWithCategory = useCallback((categoryName: string) => {
    setSelectedCategory(categoryName);
    setHistory([{ name: 'Main', tab: 'Explore' }]);
  }, []);

  const selectedAddress = useMemo(
    () => addresses.find(a => a.id === selectedAddressId) ?? addresses[0],
    [addresses, selectedAddressId],
  );

  const selectAddress = useCallback(
    (addressId: string) => {
      setSelectedAddressId(addressId);
      setLocationModalOpen(false);
      showToast('Delivery location updated');
    },
    [showToast],
  );

  const addAddress = useCallback(
    (addr: Omit<Address, 'id'>) => {
      const created: Address = {
        ...addr,
        id: `addr-${Date.now()}`,
      };
      setAddresses(prev => [...prev, created]);
      setSelectedAddressId(created.id);
      showToast('New address saved');
    },
    [showToast],
  );

  const addToCart = useCallback(
    (
      dish: Dish,
      quantity = 1,
      customizations: CustomizationOption[] = [],
      specialInstructions = '',
    ) => {
      const customKey = customizations
        .map(c => c.id)
        .sort()
        .join(',');
      const normalizedNotes = specialInstructions.trim();
      const cartItemId = `${dish.id}__${customKey}__${normalizedNotes}`;

      setCart(prev => {
        const existingIndex = prev.findIndex(item => item.cartItemId === cartItemId);
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            cartItemId,
            dish,
            quantity,
            selectedCustomizations: customizations,
            specialInstructions: normalizedNotes,
          },
        ];
      });
      showToast(`${dish.name} added to bag`);
    },
    [showToast],
  );

  const updateCartQuantity = useCallback((cartItemId: string, delta: number) => {
    setCart(prev =>
      prev
        .map(item =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter(item => item.quantity > 0),
    );
  }, []);

  const removeCartItem = useCallback(
    (cartItemId: string) => {
      setCart(prev => prev.filter(item => item.cartItemId !== cartItemId));
      showToast('Item removed from bag');
    },
    [showToast],
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedCoupon(null);
  }, []);

  const getDishCartQuantity = useCallback(
    (dishId: string) =>
      cart
        .filter(item => item.dish.id === dishId)
        .reduce((acc, item) => acc + item.quantity, 0),
    [cart],
  );

  const decrementDishInCart = useCallback((dishId: string) => {
    setCart(prev => {
      const idx = prev.findIndex(item => item.dish.id === dishId);
      if (idx < 0) {
        return prev;
      }
      const next = [...prev];
      if (next[idx].quantity <= 1) {
        next.splice(idx, 1);
      } else {
        next[idx] = { ...next[idx], quantity: next[idx].quantity - 1 };
      }
      return next;
    });
  }, []);

  const cartTotals = useMemo<CartTotals>(() => {
    const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = cart.reduce((acc, item) => {
      const addonsTotal = item.selectedCustomizations.reduce(
        (sum, opt) => sum + opt.price,
        0,
      );
      return acc + (item.dish.price + addonsTotal) * item.quantity;
    }, 0);

    if (itemCount === 0) {
      return {
        itemCount: 0,
        subtotal: 0,
        deliveryFee: 0,
        taxes: 0,
        discount: 0,
        total: 0,
      };
    }

    const primaryRest = RESTAURANTS.find(r => r.id === cart[0]?.dish.restaurantId);
    const deliveryFee = subtotal >= 499 ? 0 : primaryRest?.deliveryFee ?? 25;
    const taxes = Math.round(subtotal * 0.05);

    let discount = 0;
    if (appliedCoupon && subtotal >= appliedCoupon.minOrder) {
      if (appliedCoupon.discountType === 'percent') {
        const raw = Math.round((subtotal * appliedCoupon.discountValue) / 100);
        discount = appliedCoupon.maxDiscount
          ? Math.min(raw, appliedCoupon.maxDiscount)
          : raw;
      } else {
        discount = appliedCoupon.discountValue;
      }
    }

    const total = Math.max(0, subtotal + deliveryFee + taxes - discount);
    return { itemCount, subtotal, deliveryFee, taxes, discount, total };
  }, [cart, appliedCoupon]);

  const applyCouponCode = useCallback(
    (code: string): { ok: boolean; message: string } => {
      const normalized = code.trim().toUpperCase();
      if (!normalized) {
        return { ok: false, message: 'Enter a coupon code to apply.' };
      }
      const found = COUPONS.find(c => c.code === normalized);
      if (!found) {
        return {
          ok: false,
          message: 'Invalid code. Try CRAVE20, FIRST50, or FOOD10.',
        };
      }
      if (cartTotals.subtotal < found.minOrder) {
        return {
          ok: false,
          message: `Add ₹${found.minOrder - cartTotals.subtotal} more to unlock ${found.code}.`,
        };
      }
      setAppliedCoupon(found);
      showToast(`Coupon ${found.code} applied!`);
      return { ok: true, message: `${found.code} applied successfully!` };
    },
    [cartTotals.subtotal, showToast],
  );

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    showToast('Coupon removed');
  }, [showToast]);

  const toggleFavouriteRestaurant = useCallback(
    (restaurantId: string) => {
      setFavouriteRestaurantIds(prev => {
        const exists = prev.includes(restaurantId);
        showToast(exists ? 'Removed from favourites' : 'Saved restaurant to favourites');
        return exists
          ? prev.filter(id => id !== restaurantId)
          : [...prev, restaurantId];
      });
    },
    [showToast],
  );

  const toggleFavouriteDish = useCallback(
    (dishId: string) => {
      setFavouriteDishIds(prev => {
        const exists = prev.includes(dishId);
        showToast(exists ? 'Removed dish from favourites' : 'Saved dish to favourites');
        return exists ? prev.filter(id => id !== dishId) : [...prev, dishId];
      });
    },
    [showToast],
  );

  const isRestaurantFavourite = useCallback(
    (restaurantId: string) => favouriteRestaurantIds.includes(restaurantId),
    [favouriteRestaurantIds],
  );

  const isDishFavourite = useCallback(
    (dishId: string) => favouriteDishIds.includes(dishId),
    [favouriteDishIds],
  );

  const placeOrder = useCallback(
    ({
      paymentMethod,
    }: {
      paymentMethod: PaymentMethodType;
      deliveryInstructions: string;
      contactName: string;
      contactPhone: string;
    }): Order | null => {
      if (cart.length === 0) {
        return null;
      }
      const primaryRest =
        RESTAURANTS.find(r => r.id === cart[0].dish.restaurantId) ?? RESTAURANTS[0];

      const orderId = `CRV${Math.floor(20261202 + Math.random() * 8900)}`;
      const newOrder: Order = {
        id: orderId,
        restaurantId: primaryRest.id,
        restaurantName: primaryRest.name,
        restaurantImage: primaryRest.coverImage,
        items: cart.map(ci => ({
          dishId: ci.dish.id,
          name: ci.dish.name,
          quantity: ci.quantity,
          price:
            ci.dish.price +
            ci.selectedCustomizations.reduce((s, o) => s + o.price, 0),
          image: ci.dish.image,
          customizations: ci.selectedCustomizations.map(c => c.name),
        })),
        itemCount: cartTotals.itemCount,
        subtotal: cartTotals.subtotal,
        deliveryFee: cartTotals.deliveryFee,
        taxes: cartTotals.taxes,
        discount: cartTotals.discount,
        total: cartTotals.total,
        status: 'active',
        stageIndex: 0,
        estimatedDelivery: primaryRest.deliveryTime,
        deliveryPartner: {
          name: 'Rahul',
          rating: 4.9,
          vehicle: 'TN 39 CX 4821',
          phone: '+91 97890 11234',
        },
        address: `${selectedAddress.street}, ${selectedAddress.city}`,
        paymentMethod,
        placedAt: 'Just now',
        couponCode: appliedCoupon?.code,
      };

      setOrders(prev => [newOrder, ...prev]);
      setCart([]);
      setAppliedCoupon(null);
      setHistory([
        { name: 'Main', tab: 'Orders' },
        { name: 'OrderTracking', orderId: newOrder.id },
      ]);
      showToast('Order confirmed! Tracking live.');
      return newOrder;
    },
    [cart, cartTotals, selectedAddress, appliedCoupon, showToast],
  );

  const advanceOrderStage = useCallback((orderId: string) => {
    setOrders(prev =>
      prev.map(order => {
        if (order.id !== orderId) {
          return order;
        }
        const nextStage = Math.min(5, order.stageIndex + 1) as OrderStageIndex;
        return {
          ...order,
          stageIndex: nextStage,
          status: nextStage === 5 ? 'delivered' : 'active',
          estimatedDelivery:
            nextStage === 5
              ? 'Delivered'
              : `${Math.max(4, (5 - nextStage) * 5)} minutes`,
        };
      }),
    );
  }, []);

  const reorderPastOrder = useCallback(
    (order: Order) => {
      order.items.forEach(item => {
        const dish = DISHES.find(d => d.id === item.dishId);
        if (dish) {
          addToCart(dish, item.quantity);
        }
      });
      pushScreen({ name: 'Cart' });
    },
    [addToCart, pushScreen],
  );

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setSelectedCategory(null);
    setSearchQuery('');
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      screen,
      goToTab,
      openRestaurant,
      openCart,
      openCheckout,
      openOrderTracking,
      openOffers,
      goBack,
      selectedDish,
      openDishModal: dish => setSelectedDish(dish),
      closeDishModal: () => setSelectedDish(null),
      locationModalOpen,
      openLocationModal: () => setLocationModalOpen(true),
      closeLocationModal: () => setLocationModalOpen(false),
      addresses,
      selectedAddress,
      selectAddress,
      addAddress,
      searchQuery,
      setSearchQuery,
      selectedCategory,
      setSelectedCategory,
      filters,
      setFilters,
      resetFilters,
      exploreWithCategory,
      cart,
      cartTotals,
      appliedCoupon,
      addToCart,
      updateCartQuantity,
      removeCartItem,
      clearCart,
      applyCouponCode,
      removeCoupon,
      getDishCartQuantity,
      decrementDishInCart,
      favouriteRestaurantIds,
      favouriteDishIds,
      toggleFavouriteRestaurant,
      toggleFavouriteDish,
      isRestaurantFavourite,
      isDishFavourite,
      orders,
      placeOrder,
      advanceOrderStage,
      reorderPastOrder,
      toastMessage,
      showToast,
    }),
    [
      screen,
      goToTab,
      openRestaurant,
      openCart,
      openCheckout,
      openOrderTracking,
      openOffers,
      goBack,
      selectedDish,
      locationModalOpen,
      addresses,
      selectedAddress,
      selectAddress,
      addAddress,
      searchQuery,
      selectedCategory,
      filters,
      resetFilters,
      exploreWithCategory,
      cart,
      cartTotals,
      appliedCoupon,
      addToCart,
      updateCartQuantity,
      removeCartItem,
      clearCart,
      applyCouponCode,
      removeCoupon,
      getDishCartQuantity,
      decrementDishInCart,
      favouriteRestaurantIds,
      favouriteDishIds,
      toggleFavouriteRestaurant,
      toggleFavouriteDish,
      isRestaurantFavourite,
      isDishFavourite,
      orders,
      placeOrder,
      advanceOrderStage,
      reorderPastOrder,
      toastMessage,
      showToast,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
};
