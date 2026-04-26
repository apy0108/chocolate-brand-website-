import { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { CartContext } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
        
        // Fetch related products
        const resAll = await api.get('/products');
        setRelatedProducts(resAll.data.filter(p => p.category === res.data.category && p._id !== res.data._id).slice(0, 3));
      } catch (error) {
        console.error('Error fetching product', error);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) return <div className="container" style={{ textAlign: 'center', padding: '4rem' }}>Loading...</div>;

  return (
    <div className="container" style={{ padding: '4rem 20px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem' }}>
        <div style={{ flex: '1 1 400px' }}>
          <img src={product.imageUrl} alt={product.name} style={{ width: '100%', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }} />
        </div>
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h1 style={{ fontSize: '3rem', color: 'var(--color-dark-brown)', marginBottom: '1rem' }}>{product.name}</h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>{product.description}</p>
          <p style={{ fontSize: '2rem', color: 'var(--color-gold)', fontWeight: 'bold', marginBottom: '2rem' }}>${product.price.toFixed(2)}</p>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <label style={{ fontWeight: 'bold' }}>Quantity:</label>
            <input 
              type="number" 
              min="1" 
              value={quantity} 
              onChange={(e) => setQuantity(Number(e.target.value))} 
              style={{ width: '60px', padding: '5px', fontSize: '1.2rem' }}
            />
          </div>
          
          <button className="btn" onClick={() => addToCart(product._id, quantity)} style={{ fontSize: '1.2rem', padding: '15px' }}>Add to Cart</button>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div style={{ marginTop: '5rem' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2.5rem' }}>You Might Also Like</h2>
          <div className="grid grid-3">
            {relatedProducts.map(p => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
