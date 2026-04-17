import React, { useEffect, useState } from "react";
import axios from "axios";
import "./css/WishlistPage.css";
import Navbar from "../../components/layout/Navbar/Navbar";
import WishlistIcon from "../../components/common/Icon/WishlistIcon";
import Button from "../../components/common/Button/Button";

const userId = 1; // for testing

function WishlistPage() {
  const [items, setItems] = useState([]);

  const loadWishlist = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/api/wishlist/${userId}`
      );
      setItems(res.data);
    } catch (error) {
      console.error("Error loading wishlist:", error);
    }
  };

  const removeWishlist = async (wishlistId) => {
    await axios.delete(
      `http://localhost:8080/api/wishlist/${wishlistId}`
    );
    loadWishlist();
  };

  const moveToCart = async (wishlistId) => {
    await axios.post(
      `http://localhost:8080/api/wishlist/move-to-cart/${wishlistId}/${userId}`
    );
    loadWishlist();
  };

  useEffect(() => {
    loadWishlist();
  }, []);

  return (
    <>
      <Navbar />

      <div className="wishlist-wrapper">
        <div className="wishlist-header-row">
          <h1>My Wishlist</h1>
        </div>

        <p className="wishlist-count">
          {items.length} {items.length === 1 ? "product" : "products"} in your wishlist
        </p>

        <div className="wishlist-list">
          {items.length === 0 ? (
            <div className="wishlist-empty">
              <p>Your wishlist is empty</p>
            </div>
          ) : (
            items.map((item) => (
              <div className="wishlist-card" key={item.wishlistId}>
                
                <div className="wishlist-img-container">
                  <button
                    className="wishlist-heart-btn"
                    onClick={() => removeWishlist(item.wishlistId)}
                  >
                    <WishlistIcon filled size={20} />
                  </button>

                  {/* ✅ FIXED: render image instead of plain text */}
                  <img
                    src="https://via.placeholder.com/300"
                    alt="product"
                    className="wishlist-img"
                  />
                </div>

                <div className="wishlist-details">
                  <p className="wishlist-name">
                    Product ID: {item.productId}
                  </p>
                  <p className="wishlist-desc">
                    Product description here...
                  </p>

                  <div className="wishlist-actions">
                    <Button
                      variant="black"
                      onClick={() => moveToCart(item.wishlistId)}
                      style={{ flex: 1 }}
                    >
                      Move to Cart
                    </Button>

                    <Button
                      variant="primary"
                      onClick={() => console.log("Buy Now:", item.productId)}
                      style={{ flex: 1 }}
                    >
                      Buy Now
                    </Button>
                  </div>
                </div>

              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

export default WishlistPage;
