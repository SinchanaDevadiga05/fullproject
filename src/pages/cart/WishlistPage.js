import React, { useEffect, useState } from "react";
//import { useNavigate } from "react-router-dom";
import "./css/WishlistPage.css";
import Navbar from "../../components/layout/Navbar/Navbar";
import wishlistService from "../../services/cart/wishlistService";

const userId = 1;

function WishlistPage() {
  const [items, setItems] = useState([]);
  //const navigate = useNavigate();

  const loadWishlist = async () => {
    const res = await wishlistService.getWishlist(userId);
    setItems(res.data);
  };

  useEffect(() => {
    loadWishlist();
  }, []);

  const removeWishlist = async (wishlistId) => {
    await wishlistService.deleteWishlistItem(wishlistId);
    loadWishlist();
  };

  // ✅ MOVE TO CART WORKING
  const moveToCart = async (wishlistId) => {
    await wishlistService.moveToCart(wishlistId, userId);
    loadWishlist();
  };

  // ✅ BUY NOW WORKING
  // const buyNow = async (wishlistId) => {
  //   await wishlistService.moveToCart(wishlistId, userId);
  //   navigate("/cart"); // redirect to cart page
  // };

  return (
    <>
      <Navbar />

      <div className="wishlist-container">
        <div className="wishlist-title-row">
          <h2>My Wishlist</h2>
          <p>{items.length} products in your wishlist</p>
        </div>

        <div className="wishlist-grid">
          {items.map(item => (
            <div className="wishlist-card" key={item.wishlistId}>
              {/* IMAGE */}
              <div className="wishlist-image-box">
                <button
                  className="wishlist-heart-btn"
                  onClick={() => removeWishlist(item.wishlistId)}
                >
                  ❤️
                </button>
                <span className="image-placeholder">product</span>
              </div>

              {/* DETAILS */}
              <div className="wishlist-details">
                <p className="product-id">
                  Product ID: {item.productId}
                </p>

                <p className="product-price">
                  ₹{(Number(item.unitPrice) || 0).toFixed(2)}
                </p>

                <p className="product-desc">
                  Product description here...
                </p>

                <div className="wishlist-actions">
                  <button
                    className="btn-black"
                    onClick={() => moveToCart(item.wishlistId)}
                  >
                    Move to Cart
                  </button>

                  <button
                    className="btn-blue"
                   onClick={() => window.location.href = "/payments"}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default WishlistPage;
