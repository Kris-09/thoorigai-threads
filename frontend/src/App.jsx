import { useState, useEffect } from 'react'
import ProductCard from './ProductCard'

function App() {
  const [products, setProducts] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [selected, setSelected] = useState(null)

  useEffect(() => {
    fetch('http://localhost:8081/products')
    .then(response => {
      if (!response.ok) {
        throw new Error()
      }
      return response.json()
    })
    .then(data => setProducts(data))
    .catch(() => {
      setError("Servers down. Please try again later.")
    })
    .finally(() => {
      setLoading(false)
    })
  }, [])

  const [categories, setCategories] = useState([])
  useEffect(() => {
    fetch('http://localhost:8081/categories')
    .then(response => response.json())
    .then(data => setCategories(data))
  }, [])

  const [featured, setFeatured] = useState([])
  useEffect(() => {
    fetch('http://localhost:8081/products/featured')
    .then(response => response.json())
    .then(data => setFeatured(data))
  }, [])

  if (loading) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  const visibleProducts = products.filter(product => selected === null || product.categoryId === selected)

  return (
    <div>
      <h1>Thoorigai Threads</h1>
      <button onClick={() => setSelected(null)}>
        All
      </button>
      {categories.map(category => (
        <button key={category.id} onClick={() => setSelected(category.id)}>
          {category.name}
        </button>
      ))}
      <h2>Featured</h2>
      {featured.map(product => (
        <ProductCard
          key={product.id}
          name={product.name}
          categoryName={product.categoryName}
          price={product.price}
          description={product.description}
          size={product.size}
        />
      ))}

      <h2>All Products</h2>
      {visibleProducts.map(product => (
        <ProductCard
          key={product.id}
          name={product.name}
          categoryName={product.categoryName}
          price={product.price}
          description={product.description}
          size={product.size}
        />
      ))}
    </div>
  )
}

export default App