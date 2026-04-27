import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getUserProductDetails } from '../../services/productservice/productService';
import ProductSearch from '../../components/SeardhBar/ProductSearch';
import './css/ViewProductDetails.css';
import { addToCart, buyProduct } from '../../services/productservice/productService';
import Navbar from "../../components/layout/Navbar/Navbar";

export default function ViewProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getUserProductDetails(id);
        setProduct(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProduct();
  }, [id]);

  const handleSearchResults = (results) => {
    if (results && results.length > 0) {
      setProduct(results[0]);
    }
  };

  const USER_ID = 3; // later replace with login user

  const handleAddToCart = async () => {
    try {
      const payload = {
        userId: USER_ID,
        productId: product.productId
      };

      await addToCart(payload);

      alert('Added to cart 🛒');
    } catch (err) {
      console.error(err);
      alert('Failed to add to cart');
    }
  };

  const handleBuyNow = async () => {
    try {
      const payload = {
        userId: USER_ID,
        productId: product.productId,
        quantity: Number(quantity)
      };

      await buyProduct(payload);

      alert('Order placed successfully ✅');
    } catch (err) {
      console.error(err);
      alert('Failed to buy product');
    }
  };

  if (!product) return <p>Loading...</p>;

  return (
    <>
    <Navbar /> 
    <div className="pd-page">
     
      <ProductSearch onResults={handleSearchResults} />

      <div className="pd-card">
        <img src={product.imageUrl} alt={product.productName} />

        <div className="pd-info">
          <h2>{product.productName}</h2>
          <p>{product.description}</p>

          <p className="pd-category">{product.categoryName}</p>
          <p className="pd-price">₹{product.price}</p>
          <p className="pd-vendor">By {product.vendorName}</p>

          <span className="pd-status">
            {product.availabilityMessage}
          </span>

          <div className="pd-actions">
            

            <button
              className="btn btn-cart"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>

            <button
              className="btn btn-buy"
              onClick={handleBuyNow}
            >
              Buy Now 
            </button>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="pd-qty"
            />
          </div>
        </div>
      </div>
    </div>
    </>
  );
}