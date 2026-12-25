
import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-about">
          <h2>Home<span>Shop.</span></h2>
          <p>
            Your trusted online home-based shopping platform.
            Discover unique products and support creative home-based businesses.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Shopping Cart</Link>
          <Link to="/login">My Account</Link>
        </div>

        <div className="footer-links">
          <h3>Customer Support</h3>
          <Link to="/products">Shop Categories</Link>
          <Link to="/register">Create Account</Link>
          <Link to="/login">Login</Link>
          <Link to="/checkout">Checkout</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@homeshop.com</p>
          <p>Online Shopping Platform</p>
          <p>Pakistan</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 HomeShop. All Rights Reserved.</p>
        <p>Designed with care for home-based businesses.</p>
      </div>
    </footer>
  )
}

export default Footer
