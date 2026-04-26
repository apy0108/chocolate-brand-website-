import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get('/products');
        setFeaturedProducts(res.data.slice(0, 3)); // Get first 3 for featured
      } catch (error) {
        console.error('Failed to fetch products', error);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(rgba(59, 26, 8, 0.7), rgba(59, 26, 8, 0.7)), url("https://images.unsplash.com/photo-1511381939415-e440c88218d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80") center/cover',
        color: 'var(--color-cream)',
        padding: '100px 20px',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '4rem', color: 'var(--color-gold)', marginBottom: '1rem' }}>Delicious</h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Handmade with Love. Chocolates, Fudge & Cookies.</p>
        <Link to="/shop" className="btn" style={{ fontSize: '1.2rem', padding: '15px 30px' }}>Shop Now</Link>
      </section>

      {/* Featured Products */}
      <section className="container" style={{ padding: '4rem 20px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '2rem' }}>Featured Delights</h2>
        <div className="grid grid-3">
          {featuredProducts.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* About Us */}
      <section style={{ backgroundColor: 'var(--color-dark-brown)', color: 'var(--color-cream)', padding: '4rem 20px' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
          <h2 style={{ color: 'var(--color-gold)', marginBottom: '1.5rem', fontSize: '2.5rem' }}>Our Story</h2>
          <p style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
            At Delicious, we believe in the magic of homemade treats. Every chocolate, fudge, and cookie is crafted in small batches using only the finest ingredients. Our recipes have been passed down through generations, ensuring every bite brings a moment of pure joy and sweet nostalgia.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container" style={{ padding: '4rem 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>What Our Customers Say</h2>
        <div className="grid grid-3">
          <div style={{ padding: '2rem', backgroundColor: 'var(--color-white)', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>"The best dark chocolate I've ever had. So rich and smooth!"</p>
            <h4 style={{ color: 'var(--color-gold)' }}>- Sarah J.</h4>
          </div>
          <div style={{ padding: '2rem', backgroundColor: 'var(--color-white)', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>"Their caramel pecan fudge is absolutely addictive. Highly recommend!"</p>
            <h4 style={{ color: 'var(--color-gold)' }}>- Michael T.</h4>
          </div>
          <div style={{ padding: '2rem', backgroundColor: 'var(--color-white)', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>"Huge cookies, loaded with chocolate. Will be ordering again!"</p>
            <h4 style={{ color: 'var(--color-gold)' }}>- Emily R.</h4>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
