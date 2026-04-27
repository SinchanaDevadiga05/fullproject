import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllProductsForUser } from '../../services/productservice/productService';
import WishlistButton from '../../components/WishlistButton';
import ProductSearch from '../../components/SeardhBar/ProductSearch';
import Categories from '../../components/Category/Category';
import './css/ViewProducts.css';
import Navbar from "../../components/layout/Navbar/Navbar";

export default function ViewProducts() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getAllProductsForUser();
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProducts();
  }, []);

  const handleSearchResults = (results) => {
    setProducts(results);
  };

  return (
    <>
    <Navbar/>
    <div className="vp-page">
      
      <ProductSearch onResults={handleSearchResults} />
      <Categories onResults={setProducts} />
      

      <div className="vp-grid">
        {products.map((p) => (
          <div
            className="vp-card"
            key={p.productId}
            onClick={() => navigate(`/product/${p.productId}`)}
          >
            <img src={p.imageUrl} alt={p.productName} />

            <div className="vp-card-body">
              <h3>{p.productName}</h3>
              <p className="vp-category">{p.categoryName}</p>
              <p className="vp-price">₹{p.price}</p>
              <p className="vp-vendor">{p.vendorName}</p>

              <span className={`vp-status ${p.status}`}>
                {p.status}
              </span>

              <WishlistButton productId={p.productId} />
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}