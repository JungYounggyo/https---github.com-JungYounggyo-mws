const endpoints = {
  // Auth
  LOGIN: '/auth/login',
  REFRESH_TOKEN: '/auth/refresh-token',

  // Users
  GET_USERS: '/users',
  GET_USER: (userId) => `/users/${userId}`,
  CREATE_USER: '/users',
  UPDATE_USER: (userId) => `/users/${userId}`,
  DELETE_USER: (userId) => `/users/${userId}`,

  // Products
  GET_PRODUCTS: '/products',
  GET_PRODUCT: (productId) => `/products/${productId}`,
  CREATE_PRODUCT: '/products',
  UPDATE_PRODUCT: (productId) => `/products/${productId}`,
  DELETE_PRODUCT: (productId) => `/products/${productId}`,

  // Orders
  GET_ORDERS: '/orders',
  GET_ORDER: (orderId) => `/orders/${orderId}`,
  CREATE_ORDER: '/orders',
  UPDATE_ORDER: (orderId) => `/orders/${orderId}`,
  DELETE_ORDER: (orderId) => `/orders/${orderId}`,
};

export default endpoints;