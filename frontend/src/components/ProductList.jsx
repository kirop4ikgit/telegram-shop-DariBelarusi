import React from 'react';
import ProductCard from './ProductCard';
import './ProductList.css';

function ProductList({ products }) {
  // Проверка что products существует и это массив
  if (!products || !Array.isArray(products) || products.length === 0) {
    return <div className="no-products">Продукты не найдены</div>;
  }

  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;