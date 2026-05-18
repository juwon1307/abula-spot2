export const ROUTES = {
  HOME: '/',
  MENU: '/menu',
  DISH: (id) => `/dish/${id}`,
  CART: '/cart',
  CHECKOUT: '/checkout',
  ORDER_CONFIRMATION: (id) => `/order-confirmation/${id}`,
  DASHBOARD: '/dashboard',
  CONTACT: '/contact',
  FAQ: '/faq',
  LOGIN: '/login',
  REGISTER: '/register',
  PROFILE: '/profile',
  ORDERS: '/orders',
  FAVORITES: '/favorites',
  ADDRESSES: '/addresses'
};

export const PROTECTED_ROUTES = [
  ROUTES.DASHBOARD,
  ROUTES.CHECKOUT,
  ROUTES.PROFILE,
  ROUTES.ORDERS,
  ROUTES.FAVORITES,
  ROUTES.ADDRESSES
];