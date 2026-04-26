import { useEffect, useState } from 'react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get('/products');
        setProducts(res.data);
        setFilteredProducts(res.data);
      } catch (error) {
        console.error('Error fetching products', error);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let result = products;
    if (category !== 'all') {
      result = result.filter(p => p.category === category);
    }
    if (searchTerm) {
      result = result.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    setFilteredProducts(result);
  }, [category, searchTerm, products]);

  return (
    <div className="container" style={{ padding: '2rem 20px' }}>
      <div className="page-header">
        <h1>Our Menu</h1>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <button className={`btn ${category === 'all' ? '' : 'btn-secondary'}`} onClick={() => setCategory('all')} style={{ marginRight: '10px' }}>All</button>
          <button className={`btn ${category === 'chocolate' ? '' : 'btn-secondary'}`} onClick={() => setCategory('chocolate')} style={{ marginRight: '10px' }}>Chocolates</button>
          <button className={`btn ${category === 'fudge' ? '' : 'btn-secondary'}`} onClick={() => setCategory('fudge')} style={{ marginRight: '10px' }}>Fudge</button>
          <button className={`btn ${category === 'cookie' ? '' : 'btn-secondary'}`} onClick={() => setCategory('cookie')}>Cookies</button>
        </div>
        <div>
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-control"
            style={{ width: '300px' }}
          />
        </div>
      </div>

      <div className="grid grid-3">
        {filteredProducts.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
      {filteredProducts.length === 0 && <p style={{ textAlign: 'center', marginTop: '2rem' }}>No products found.</p>}
    </div>
  );
};

export default Shop;
