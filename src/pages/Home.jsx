
import { Link } from 'react-router-dom'
import './Home.css'

const categories = [
  {
    name: 'Home Decor',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600'
  },
  {
    name: 'Clothing',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600'
  },
  {
    name: 'Accessories',
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600'
  },
  {
    name: 'Handmade',
    image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=600'
  }
]

const products = [
  {
    id: 1,
    name: 'Handmade Decoration',
    price: 'Rs. 1,500',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600'
  },
  {
    id: 2,
    name: 'Traditional Clothing',
    price: 'Rs. 2,500',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600'
  },
  {
    id: 3,
    name: 'Handmade Accessories',
    price: 'Rs. 800',
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600'
  }
]

function Home() {
  return (
    <div className="home">

      <section className="hero">
        <div className="hero-content">
          <p className="hero-subtitle">WELCOME TO HOMESHOP</p>

          <h1>
            Discover the Art of
            <span> Handmade Living</span>
          </h1>

          <p className="hero-description">
            Explore unique products, beautiful creations and
            special collections from home-based businesses.
          </p>

          <Link to="/products" className="hero-btn">
            Explore Collection →
          </Link>
        </div>
      </section>

      <section className="categories">
        <div className="home-heading">
          <p>EXPLORE OUR COLLECTION</p>
          <h2>Shop By Categories</h2>
        </div>

        <div className="category-list">
          {categories.map((category) => (
            <Link
              to="/products"
              className="category-card"
              key={category.name}
            >
              <img src={category.image} alt={category.name} />
              <div className="category-overlay">
                <h3>{category.name}</h3>
                <span>Explore →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="featured">
        <div className="home-heading">
          <p>HANDPICKED FOR YOU</p>
          <h2>Featured Products</h2>
        </div>

        <div className="product-list">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <Link to={`/product/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />
              </Link>

              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.price}</p>

                <Link
                  to={`/product/${product.id}`}
                  className="product-btn"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="why-us">
        <p>OUR PROMISE</p>
        <h2>Why Choose HomeShop?</h2>
        <p className="why-description">
          We bring creativity and quality together by supporting
          home-based businesses and connecting customers with
          unique products made with care.
        </p>
      </section>

    </div>
  )
}

export default Home
