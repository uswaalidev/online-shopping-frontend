
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'
import './Products.css'

function Products() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/Products')
        const data = response.data

        const productList = Array.isArray(data)
          ? data
          : data?.$values || data?.items || data?.data || []

        setProducts(productList)
      } catch (err) {
        console.error('Error fetching products:', err)
        setError(
          err.response?.status === 401
            ? 'Authentication required to load products.'
            : 'Unable to load products. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const filteredProducts = products.filter((product) => {
    const name = product.name || product.productName || ''
    const productCategory =
      product.category || product.categoryName || ''

    const matchesSearch = name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory =
      category === 'All' || productCategory === category

    return matchesSearch && matchesCategory
  })

  return (
    <div className="products-page">
      <div className="products-heading">
        <p>DISCOVER OUR COLLECTION</p>
        <h1>Our Products</h1>
        <span>Unique finds, carefully selected for you.</span>
      </div>

      <div className="product-filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Home Decor">Home Decor</option>
          <option value="Clothing">Clothing</option>
          <option value="Accessories">Accessories</option>
          <option value="Handmade">Handmade</option>
        </select>
      </div>

      {loading ? (
        <p className="no-products">Loading products...</p>
      ) : error ? (
        <p className="no-products">{error}</p>
      ) : (
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => {
              const id = product.id ?? product.productId
              const name = product.name || product.productName || 'Product'
              const price = Number(product.price ?? 0)

              const productCategory =
                product.category || product.categoryName || 'Handmade'

              const image =
                product.primaryImageUrl ||
                product.imageUrl ||
                product.image ||
                product.imagePath ||
                'https://placehold.co/600x600?text=Product'

              return (
                <div className="shop-product-card" key={id}>
                  <Link to={`/product/${id}`}>
                    <img
                      src={image}
                      alt={name}
                      className="shop-product-image"
                      onError={(e) => {
                        e.currentTarget.onerror = null
                        e.currentTarget.src =
                          'https://placehold.co/600x600?text=Image+Unavailable'
                      }}
                    />
                  </Link>

                  <div className="shop-product-info">
                    <span className="product-category">
                      {productCategory}
                    </span>

                    <h3>{name}</h3>

                    <h4>Rs. {price.toLocaleString('en-PK')}</h4>

                    <Link
                      to={`/product/${id}`}
                      className="view-details-btn"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              )
            })
          ) : (
            <p className="no-products">No products found.</p>
          )}
        </div>
      )}
    </div>
  )
}

export default Products
