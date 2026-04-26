import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, getCartTotal } = useContext(CartContext);

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '4rem 20px' }}>
        <h2>Your Cart is Empty</h2>
        <p style={{ margin: '2rem 0' }}>Looks like you haven't added any sweet treats yet.</p>
        <Link to="/shop" className="btn">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '4rem 20px' }}>
      <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>Your Shopping Cart</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {cart.items.map(item => (
          <div key={item._id} style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            padding: '1rem',
            backgroundColor: 'var(--color-white)',
            borderRadius: '8px',
            boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: '1 1 200px' }}>
              <img src={item.productId.imageUrl} alt={item.productId.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }} />
              <div>
                <h3 style={{ fontSize: '1.2rem' }}>{item.productId.name}</h3>
                <p style={{ color: 'var(--color-gold)', fontWeight: 'bold' }}>${item.productId.price.toFixed(2)}</p>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button className="btn-secondary" onClick={() => updateQuantity(item._id, item.quantity - 1)} style={{ padding: '5px 10px' }}><FaMinus /></button>
              <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{item.quantity}</span>
              <button className="btn-secondary" onClick={() => updateQuantity(item._id, item.quantity + 1)} style={{ padding: '5px 10px' }}><FaPlus /></button>
            </div>
            
            <div style={{ fontSize: '1.2rem', fontWeight: 'bold', width: '100px', textAlign: 'right' }}>
              ${(item.productId.price * item.quantity).toFixed(2)}
            </div>
            
            <button className="btn" onClick={() => removeFromCart(item._id)} style={{ backgroundColor: 'red' }}>
              <FaTrash />
            </button>
          </div>
        ))}
      </div>
      
      <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{ width: '100%', maxWidth: '400px', backgroundColor: 'var(--color-white)', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
          <h2 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--color-gray)', paddingBottom: '1rem' }}>Cart Total</h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '2rem' }}>
            <span>Total:</span>
            <span style={{ color: 'var(--color-gold)' }}>${getCartTotal().toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="btn" style={{ width: '100%', fontSize: '1.2rem' }}>Proceed to Checkout</Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
