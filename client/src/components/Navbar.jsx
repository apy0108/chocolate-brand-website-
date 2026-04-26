import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { FaShoppingCart, FaUser } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { getCartCount } = useContext(CartContext);

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="nav-brand">Delicious</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          {user ? (
            <>
              <Link to="/profile"><FaUser /> Profile</Link>
              <Link to="/cart">
                <FaShoppingCart /> Cart ({getCartCount()})
              </Link>
              <button onClick={logout} className="btn btn-secondary" style={{ color: 'var(--color-cream)', borderColor: 'var(--color-cream)' }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="btn">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
