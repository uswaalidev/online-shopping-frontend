
import './Login.css'
import { Link } from 'react-router-dom'

function Login() {
  const handleLogin = (e) => {
    e.preventDefault()
    alert('Login API will be connected later!')
  }

  return (
    <div className="auth-page">
      <div className="auth-container">

        <h1>Welcome Back!</h1>
        <p className="auth-subtitle">
          Login to your HomeShop account
        </p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="auth-link">
          Don't have an account? <Link to="/register">Register</Link>
        </p>

      </div>
    </div>
  )
}

export default Login
