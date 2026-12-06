function ProductCard({ name, categoryName, description, size, price }) {
    return (
        <div>
            <h2>{name}</h2>
            <p>{categoryName}</p>
            <p>{description}</p>
            <p>Size: {size}</p>
            <p>${price}</p>
        </div>
    )
}

export default ProductCard