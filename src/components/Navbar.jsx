
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Navbar.css'

function Navbar() {
  const { totalItems } = useCart()

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <Link to="/" className="logo">
          Home<span>Shop.</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart" className="cart-link">
            Cart <span className="cart-count">{totalItems}</span>
          </Link>
          <Link to="/login">Login</Link>
          <Link to="/register" className="register-btn">
            Register
          </Link>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
