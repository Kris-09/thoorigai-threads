function ProductCard({ name, categoryName, price }) {
    return (
        <div>
            <h2>{name}</h2>
            <p>{categoryName}</p>
            <p>${ price }</p>
        </div>
    )
}

export default ProductCard