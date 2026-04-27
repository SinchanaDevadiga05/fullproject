import axios from "axios";

const BASE_URL = "http://localhost:8080/api/wishlist";

const wishlistService = {
  addToWishlist: (userId, productId, unitPrice) =>
    axios.post(`${BASE_URL}/${userId}`, {
      productId,
      unitPrice
    }),

  getWishlist: (userId) =>
    axios.get(`${BASE_URL}/${userId}`),

  deleteWishlistItem: (wishlistId) =>
    axios.delete(`${BASE_URL}/${wishlistId}`),

  moveToCart: (wishlistId, userId) =>
    axios.post(`${BASE_URL}/move-to-cart/${wishlistId}/${userId}`)
};

export default wishlistService;
