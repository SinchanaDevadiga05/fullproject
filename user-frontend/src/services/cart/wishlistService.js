import axios from "axios";
 
const BASE_URL = "http://localhost:8080/api/wishlist";
 
const addToWishlist = (userId, productId) =>
  axios.post(`${BASE_URL}/${userId}`, { productId });
 
const moveToWishlist = (cartItem) =>
  axios.post(`${BASE_URL}/${cartItem.userId}`, { productId: cartItem.productId });
 
const getWishlist = (userId) =>
  axios.get(`${BASE_URL}/${userId}`);
 
const deleteWishlistItem = (wishlistId) =>
  axios.delete(`${BASE_URL}/${wishlistId}`);
 
export default {
  addToWishlist,
  moveToWishlist,
  getWishlist,
  deleteWishlistItem,
};