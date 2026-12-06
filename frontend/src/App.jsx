import { useState, useEffect } from 'react'
import ProductCard from './ProductCard'

function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch('http://localhost:8081/products')
    .then(response => response.json())
    .then(data => setProducts(data))
  }, [])

  return (
    <div>
      <h1>Thoorigai Threads</h1>
      {products.map(product => (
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