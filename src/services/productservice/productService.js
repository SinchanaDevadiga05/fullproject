import PRODUCT_API from '../productApi';
// GET ALL PRODUCTS (User view)
// GET ALL PRODUCTS (User view)
export const getAllProductsForUser = () =>
  PRODUCT_API.get('/products');

// GET PRODUCT DETAILS
export const getUserProductDetails = (id) =>
  PRODUCT_API.get(`/products/user/${id}`);

// SEARCH PRODUCTS
export const searchProducts = (keyword) =>
  PRODUCT_API.get(`/products/user/search`, {
    params: { keyword }
  });

// ADD PRODUCT (Vendor)
export const createProduct = (data) =>
  PRODUCT_API.post('/products', data);

// GET CATEGORIES
export const getCategories = () =>
  PRODUCT_API.get('/categories');

export const getProductsByCategory = (categoryId) =>
  PRODUCT_API.get(`/products/category/${categoryId}`);

export const addToWishlist = (data) =>
  PRODUCT_API.post('/products/user/add-to-wishlist', data);

// ADD TO CART
export const addToCart = (data) =>
  PRODUCT_API.post('/products/user/add-to-cart', data);

// BUY PRODUCT
export const buyProduct = (data) =>
  PRODUCT_API.post('/products/user/buy-product', data);