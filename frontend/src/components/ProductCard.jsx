import React from 'react';
import './ProductCard.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function ProductCard({ product }) {
  // Проверка что product существует
  if (!product) {
    return null;
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('uz-UZ').format(price) + ' сум';
  };

  const handleAddToCart = () => {
    if (window.Telegram?.WebApp) {
      window.Telegram.WebApp.showAlert(`${product.name} добавлен в корзину!`);
    } else {
      alert(`${product.name} добавлен в корзину!`);
    }
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img 
          src={`${API_URL}${product.image}`} 
          alt={product.name}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/200x150?text=No+Image';
          }}
        />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">{formatPrice(product.price)}</span>
          <button className="add-to-cart-btn" onClick={handleAddToCart}>
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;