import React, { useState, useEffect } from "react";
import "./css/CartPage.css";
import Navbar from "../../components/layout/Navbar/Navbar";
import cartService from "../../services/cart/cartService";
import wishlistService from "../../services/cart/wishlistService";

function CartPage() {
  const [items, setItems] = useState([]);

  const loadItems = async () => {
    const data = await cartService.getCartItems();
    setItems(data);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const increaseQty = async (item) => {
    const qty = item.quantity + 1;
    await cartService.updateItemQuantity(item.cartItemId, qty);
    loadItems();
  };

  const decreaseQty = async (item) => {
    if (item.quantity <= 1) return;
    const qty = item.quantity - 1;
    await cartService.updateItemQuantity(item.cartItemId, qty);
    loadItems();
  };

  const deleteItem = async (id) => {
    await cartService.deleteItem(id);
    loadItems();
  };

  const moveToWishlist = async (item) => {
    await wishlistService.addToWishlist(1, item.productId, item.unitPrice);
    await cartService.deleteItem(item.cartItemId);
    loadItems();
  };

  const subtotal = items.reduce(
    (sum, i) => sum + (i.unitPrice ?? 0) * i.quantity,
    0
  );
  const tax = subtotal * 0.08;
  const total = subtotal + tax + 10;

  return (
    <>
      <Navbar />

      <div className="cart-wrapper">
        <div className="cart-header-row">
          <h2>Shopping Cart</h2>
          
          <button
  className="continue-btn-top"
  onClick={() => window.location.href = "/products"}
>
  Continue Shopping
</button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty-state">Your cart is empty</div>
        ) : (
          <div className="cart-layout">
            {/* LEFT SIDE */}
            <div>
              {items.map((item) => (
                <div className="cart-item" key={item.cartItemId}>
                  <img
                    src="https://via.placeholder.com/90"
                    alt="product"
                    className="product-img"
                  />

                  <div className="item-middle">
                    <p className="item-category">Category</p>

                    <div className="qty-box">
                      <button onClick={() => decreaseQty(item)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQty(item)}>+</button>
                    </div>

                    <button
                      className="wishlist-btn"
                      onClick={() => moveToWishlist(item)}
                    >
                      Add to Wishlist
                    </button>
                  </div>

                  <div className="item-right">
                    <p className="item-price">
                      ${(Number(item.unitPrice) || 0).toFixed(2)}
                    </p>
                    <button
                      className="delete-icon"
                      onClick={() => deleteItem(item.cartItemId)}
                    >
                      🗑
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT SIDE */}
            <div className="order-summary">
              <h3>Order Summary</h3>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <span>$10.00</span>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button className="checkout-btn"   onClick={() => window.location.href = "/payments"}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default CartPage;