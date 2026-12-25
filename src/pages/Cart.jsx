import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Cart.css'

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    cartTotal
  } = useCart()

  return (
    <div className="cart-page">
      <div className="cart-heading">
        <p>YOUR SHOPPING BAG</p>
        <h1>Shopping Cart</h1>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <p>Discover unique products from our collection.</p>

          <Link to="/products" className="continue-shopping">
            Explore Products →
          </Link>
        </div>
      ) : (
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img
                src={
                  item.image ||
                  item.primaryImageUrl ||
                  item.imageUrl ||
                  'https://placehold.co/300x300?text=Product'
                }
                alt={item.name}
                className="cart-product-image"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://placehold.co/300x300?text=Image+Unavailable'
                }}
              />

              <div className="cart-product-info">
                <h3>{item.name}</h3>
                <p>{item.categoryName || item.category || 'Handmade'}</p>
                <strong>
                  Rs. {Number(item.price).toLocaleString('en-PK')}
                </strong>
              </div>

              <div className="quantity-controls">
                <button onClick={() => decreaseQuantity(item.id)}>
                  -
                </button>

                <span>{item.quantity}</span>

                <button onClick={() => increaseQuantity(item.id)}>
                  +
                </button>
              </div>

              <div className="cart-subtotal">
                <p>Subtotal</p>
                <strong>
                  Rs. {(Number(item.price) * item.quantity).toLocaleString('en-PK')}
                </strong>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Amount</span>
              <strong>
                Rs. {cartTotal.toLocaleString('en-PK')}
              </strong>
            </div>

            <Link to="/checkout" className="checkout-btn">
              Proceed to Checkout →
            </Link>
          </div>

          <Link to="/products" className="continue-shopping">
            ← Continue Shopping
          </Link>
        </div>
      )}
    </div>
  )
}

export default Cart