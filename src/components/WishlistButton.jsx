import { addToWishlist } from '../services/productservice/productService';

export default function WishlistButton({ productId, quantity = 1 }) {
  const handleAdd = async (e) => {
    e.stopPropagation();

    try {
      await addToWishlist({
        userId: 4,
        productId,
        quantity
      });

      alert('Added to wishlist');
    } catch (err) {
      console.error(err);
      alert('Failed');
    }
  };

  return (
    <button className="wishlist-btn" onClick={handleAdd}>
      ❤️ Add to Wishlist
    </button>
  );
}