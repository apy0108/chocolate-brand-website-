const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <h2>Delicious</h2>
        <p>Handmade with Love</p>
        <p>&copy; {new Date().getFullYear()} Delicious. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
