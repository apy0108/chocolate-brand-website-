import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { CartContext } from '../context/CartContext';

const Checkout = () => {
  const { cart, getCartTotal, clearCartState } = useContext(CartContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    country: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/orders', {
        shippingAddress: formData,
        paymentMethod: 'Cash on Delivery'
      });
      setOrderId(res.data._id);
      setSuccess(true);
      clearCartState();
    } catch (err) {
      setError('Failed to place order. Please try again.');
    }
    setLoading(false);
  };

  if (success) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '4rem 20px' }}>
        <h1 style={{ color: 'green', marginBottom: '1rem' }}>Order Placed Successfully!</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>Your order ID is: <strong>{orderId}</strong></p>
        <button onClick={() => navigate('/shop')} className="btn">Continue Shopping</button>
      </div>
    );
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '4rem 20px' }}>
        <h2>Your Cart is Empty</h2>
        <button onClick={() => navigate('/shop')} className="btn" style={{ marginTop: '2rem' }}>Back to Shop</button>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '4rem 20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '3rem' }}>Checkout</h1>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem' }}>
        <div style={{ flex: '1 1 500px' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Shipping Address</h2>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleSubmit} style={{ backgroundColor: 'var(--color-white)', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
            <div className="grid grid-2">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="fullName" className="form-control" required onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="text" name="phone" className="form-control" required onChange={handleChange} />
              </div>
            </div>
            
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="email" className="form-control" required onChange={handleChange} />
            </div>
            
            <div className="form-group">
              <label>Street Address</label>
              <input type="text" name="street" className="form-control" required onChange={handleChange} />
            </div>
            
            <div className="grid grid-2">
              <div className="form-group">
                <label>City</label>
                <input type="text" name="city" className="form-control" required onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>State</label>
                <input type="text" name="state" className="form-control" required onChange={handleChange} />
              </div>
            </div>
            
            <div className="grid grid-2">
              <div className="form-group">
                <label>Pincode</label>
                <input type="text" name="pincode" className="form-control" required onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Country</label>
                <input type="text" name="country" className="form-control" required onChange={handleChange} />
              </div>
            </div>
            
            <div style={{ marginTop: '2rem' }}>
              <button type="submit" className="btn" style={{ width: '100%', fontSize: '1.2rem' }} disabled={loading}>
                {loading ? 'Processing...' : 'Place Order (Cash on Delivery)'}
              </button>
            </div>
          </form>
        </div>
        
        <div style={{ flex: '1 1 300px' }}>
          <div style={{ backgroundColor: 'var(--color-white)', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
            <h2 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--color-gray)', paddingBottom: '1rem' }}>Order Summary</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              {cart.items.map(item => (
                <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>{item.productId.name} x {item.quantity}</span>
                  <span>${(item.productId.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 'bold', borderTop: '1px solid var(--color-gray)', paddingTop: '1rem' }}>
              <span>Total:</span>
              <span style={{ color: 'var(--color-gold)' }}>${getCartTotal().toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
