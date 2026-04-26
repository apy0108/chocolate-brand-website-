import { useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get('/orders/myorders');
        setOrders(res.data);
      } catch (error) {
        console.error('Error fetching orders', error);
      }
      setLoading(false);
    };
    if (user) {
      fetchOrders();
    }
  }, [user]);

  if (loading) return <div className="container" style={{ textAlign: 'center', padding: '4rem' }}>Loading...</div>;

  return (
    <div className="container" style={{ padding: '4rem 20px' }}>
      <div style={{ backgroundColor: 'var(--color-white)', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', marginBottom: '3rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>My Profile</h2>
        <p><strong>Email / ID:</strong> {user?.id || 'User'}</p>
        <p><strong>Role:</strong> {user?.isAdmin ? 'Admin' : 'Customer'}</p>
      </div>

      <h2>My Orders</h2>
      {orders.length === 0 ? (
        <p style={{ marginTop: '1rem' }}>You haven't placed any orders yet.</p>
      ) : (
        <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {orders.map(order => (
            <div key={order._id} style={{ backgroundColor: 'var(--color-white)', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-gray)', paddingBottom: '1rem', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <p><strong>Order ID:</strong> {order._id}</p>
                  <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p><strong>Total:</strong> <span style={{ color: 'var(--color-gold)' }}>${order.totalAmount.toFixed(2)}</span></p>
                  <p><strong>Status:</strong> <span style={{ 
                    padding: '3px 8px', 
                    borderRadius: '4px', 
                    fontSize: '0.9rem',
                    backgroundColor: order.status === 'Delivered' ? '#d4edda' : (order.status === 'Processing' ? '#fff3cd' : '#f8d7da'),
                    color: order.status === 'Delivered' ? '#155724' : (order.status === 'Processing' ? '#856404' : '#721c24')
                  }}>{order.status}</span></p>
                </div>
              </div>
              
              <div>
                <h4 style={{ marginBottom: '0.5rem' }}>Items:</h4>
                <ul style={{ paddingLeft: '1.5rem', listStyleType: 'disc' }}>
                  {order.items.map((item, index) => (
                    <li key={index}>
                      {item.productId ? item.productId.name : 'Unknown Product'} - Qty: {item.quantity} - ${(item.price * item.quantity).toFixed(2)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Profile;
