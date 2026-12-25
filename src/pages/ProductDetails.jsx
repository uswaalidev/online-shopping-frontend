import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import api from '../services/api'
import './ProductDetails.css'

function ProductDetails() {
  const { id } = useParams()
  const { addToCart } = useCart()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/Products/${id}`)
        setProduct(response.data)
      } catch (err) {
        console.error('Product details error:', err)
        setError('Product not found or unable to load.')
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (loading) {
    return <p className="product-not-found">Loading product details...</p>
  }

  if (error || !product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <p>{error}</p>
        <Link to="/products">Back to Products</Link>
      </div>
    )
  }

  const image =
    product.primaryImageUrl ||
    product.imageUrl ||
    product.image ||
    'https://placehold.co/600x600?text=Product'

  const name = product.name || product.productName || 'Product'
  const price = Number(product.price || 0)

  return (
    <div className="details-page">
      <div className="details-image">
        <img
          src={image}
          alt={name}
          onError={(e) => {
            e.currentTarget.src =
              'https://placehold.co/600x600?text=Image+Unavailable'
          }}
        />
      </div>

      <div className="details-info">
        <span className="details-category">
          {product.categoryName || 'Handmade'}
        </span>

        <h1>{name}</h1>

        <h2>Rs. {price.toLocaleString('en-PK')}</h2>

        <p>{product.description || 'No description available.'}</p>

        <div className="details-divider"></div>

        <p className="delivery-note">
          Carefully selected products from home-based sellers.
        </p>

        <button
          className="add-cart-btn"
          onClick={() => {
            addToCart({
              ...product,
              id: product.id,
              name,
              price,
              image
            })
            alert('Product added to cart successfully!')
          }}
        >
          Add to Cart
        </button>

        <br /><br />

        <Link to="/products" className="back-products">
          ← Back to Products
        </Link>
      </div>
    </div>
  )
}

export default ProductDetails