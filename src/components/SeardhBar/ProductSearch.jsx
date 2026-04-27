import { useState } from 'react';
import { searchProducts } from '../../services/productservice/productService';
import './ProductSearch.css';

export default function ProductSearch({ onResults }) {
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!keyword.trim()) return;

    try {
      setLoading(true);
      const res = await searchProducts(keyword);
      onResults(res.data);
    } catch (err) {
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search products..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
      />

      <button onClick={handleSearch}>
        {loading ? '...' : 'Search'}
      </button>
    </div>
  );
}