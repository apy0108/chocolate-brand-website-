import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-card" style={{
      border: '1px solid var(--color-gray)',
      borderRadius: '8px',
      overflow: 'hidden',
      backgroundColor: 'var(--color-white)',
      textAlign: 'center',
      paddingBottom: '1rem',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
    }}>
      <Link to={`/product/${product._id}`}>
        <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
      </Link>
      <div style={{ padding: '1rem' }}>
        <h3 style={{ fontSize: '1.2rem', margin: '0.5rem 0' }}>{product.name}</h3>
        <p style={{ color: 'var(--color-gold)', fontWeight: 'bold', fontSize: '1.1rem' }}>${product.price.toFixed(2)}</p>
      </div>
      <button className="btn" onClick={() => addToCart(product._id)}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
