function ProductCard({ product }) {
    return (
      <div className="product-card">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-image"
        />
  
        <div className="product-info">
  
          <h2>{product.title}</h2>
  
          <p className="price">
            <strong>Price:</strong> ${product.price}
          </p>
  
          <p>
            <strong>Category:</strong> {product.category}
          </p>
  
          <p className="description">
            {product.description}
          </p>
        </div>
      </div>
    );
  }
  
  export default ProductCard;