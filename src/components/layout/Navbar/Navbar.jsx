import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../common/Button/Button";
import "./Navbar.css";

/**
 * Navbar Component
 * Renders the top navigation bar containing:
 * - ShopHub brand logo
 * - Wishlist and Cart buttons
 * - Profile dropdown with multiple navigation options
 */
const Navbar = () => {
  const navigate = useNavigate();

  /** 
   * Controls visibility of the profile dropdown 
   */
  const [open, setOpen] = useState(false);

  /**
   * Handles user logout process
   * Removes stored token and redirects user to Login page
   */
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="navbar-container">
      <nav className="navbar">

        {/* Brand Logo */}
         <div
          className="navbar-brand"
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
        >
          <svg
            className="navbar-brand-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          <span className="navbar-brand-text">ShopHub</span>
        </div>
 

        {/* Right Navigation */}
        <div className="navbar-actions">

          {/* Profile dropdown wrapper */}
          <div
            className="profile-dropdown-wrapper"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <Button variant="ghost">Profile ▾</Button>

            {/* Dropdown menu */}
            {open && (
              <div className="profile-dropdown">

                {/* My Profile link */}
                <div className="dropdown-item" onClick={() => navigate("/profile")}>
                  <span className="dropdown-icon"><ProfileIcon /></span>
                  My Profile
                </div>

                {/* Orders link */}
                <div className="dropdown-item" onClick={() => navigate("/orders")}>
                  <span className="dropdown-icon"><OrderIcon /></span>
                  Order History
                </div>

                {/* Wishlist link */}
                <div className="dropdown-item" onClick={() => navigate("/wishlist")}>
                  <span className="dropdown-icon"><HeartIcon /></span>
                  Wishlist
                </div>

                {/* Cart link */}
                <div className="dropdown-item" onClick={() => navigate("/cart")}>
                  <span className="dropdown-icon"><CartMenuIcon /></span>
                  Cart
                </div>

                <hr className="dropdown-divider" />

                {/* Logout action */}
                <div className="dropdown-item logout-item" onClick={handleLogout}>
                  <span className="dropdown-icon"><LogoutIcon /></span>
                  Logout
                </div>

              </div>
            )}
          </div>

          {/* Wishlist button */}
          <Button variant="ghost" onClick={() => navigate("/wishlist")}>
            Wishlist
          </Button>

          {/* Cart button */}
          <Button variant="ghost" onClick={() => navigate("/cart")} icon={<CartIcon />}>
            Cart
          </Button>

        </div>

      </nav>
    </header>
  );
};

/**
 * SVG icon: User Profile
 */
const ProfileIcon = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <circle cx="12" cy="7" r="4" />
    <path d="M6 21v-2a6 6 0 0 1 12 0v2" />
  </svg>
);

/**
 * SVG icon: Orders / History
 */
const OrderIcon = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

/**
 * SVG icon: Wishlist / Heart
 */
const HeartIcon = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6L12 21l8.8-8.6a5.4 5.4 0 0 0 0-7.8z" />
  </svg>
);

/**
 * SVG icon: Cart inside dropdown
 */
const CartMenuIcon = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.3 12h13l2-8H6" />
  </svg>
);

/**
 * SVG icon: Logout
 */
const LogoutIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#d32f2f"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 17l5-5-5-5" />
    <path d="M21 12H9" />
    <path d="M12 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h7" />
  </svg>
);

/**
 * SVG icon: Cart on navbar button
 */
const CartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1.5" />
    <circle cx="20" cy="21" r="1.5" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

export default Navbar;
