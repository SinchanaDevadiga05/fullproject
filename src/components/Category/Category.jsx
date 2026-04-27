import { useEffect, useState } from 'react';
import { getCategories, getProductsByCategory } from '../../services/productservice/productService';
import './Category.css';

export default function Categories({ onResults }) {
  const [categories, setCategories] = useState([]);
  const [active, setActive] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleClick = async (categoryId) => {
    setActive(categoryId);

    try {
      const res = await getProductsByCategory(categoryId);
      onResults(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="cat-wrapper">
      {categories.map((cat) => (
        <div
          key={cat.categoryId}
          className={`cat-card ${active === cat.categoryId ? 'active' : ''}`}
          onClick={() => handleClick(cat.categoryId)}
        >
          <span>{cat.categoryName}</span>
        </div>
      ))}
    </div>
  );
}