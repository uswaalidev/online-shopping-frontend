
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'
import api from '../services/api'
import './Checkout.css'

function Checkout() {
  const { cartItems, cartTotal } = useCart()
  const [addressId, setAddressId] = useState('1')
  const [paymentMethod, setPaymentMethod] = useState('1')
  const [couponCode, setCouponCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [order, setOrder] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const orderData = {
        addressId: Number(addressId),
        paymentMethod: Number(paymentMethod),
        couponCode: couponCode.trim() || null
      }

      const response = await api.post('/Orders', orderData)
      setOrder(response.data)
    } catch (err) {
      console.error(err)
      setError(
        err.response?.data?.message ||
        'Unable to place order. Please check your login and delivery address.'
      )
    } finally {
      setLoading(false)
    }
  }

  if (cartItems.length === 0 && !order) {
    return (
      <div className="checkout-page">
        <h2>Your cart is empty!</h2>
        <Link to="/products">Shop Now</Link>
      </div>
    )
  }

  if (order) {
    return (
      <div className="checkout-page order-success">
        <h1>Thank You!</h1>
        <h2>Your order has been submitted!</h2>
        <p>Order Number: {order.orderNumber}</p>
        <p>Total: Rs. {Number(order.totalAmount).toLocaleString('en-PK')}</p>
        <Link to="/products">Continue Shopping</Link>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-container">
        <div className="checkout-form">
          <h2>Delivery & Payment</h2>

          <form onSubmit={handleSubmit}>
            <label>Address ID</label>
            <input
              type="number"
              min="1"
              value={addressId}
              onChange={(e) => setAddressId(e.target.value)}
              required
            />

            <label>Payment Method</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option value="1">Payment Method 1</option>
              <option value="2">Payment Method 2</option>
              <option value="3">Payment Method 3</option>
            </select>

            <label>Coupon Code (Optional)</label>
            <input
              type="text"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              placeholder="Enter coupon code"
            />

            {error && <p className="error-message">{error}</p>}

            <button type="submit" disabled={loading}>
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        </div>

        <div className="order-summary">
          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <p key={item.id}>
              {item.name} × {item.quantity}
              <span>
                Rs. {(Number(item.price) * item.quantity).toLocaleString('en-PK')}
              </span>
            </p>
          ))}

          <h3>Total: Rs. {cartTotal.toLocaleString('en-PK')}</h3>
        </div>
      </div>
    </div>
  )
}

export default Checkout
