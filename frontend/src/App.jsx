import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import ProductList from './components/ProductList';
import StoreMap from './components/StoreMap';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function App() {
  const [products, setProducts] = useState([]);
  const [storeLocation, setStoreLocation] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [categories, setCategories] = useState(['Все']);
  const [activeTab, setActiveTab] = useState('products'); // products или map

  useEffect(() => {
    // Инициализация Telegram WebApp
    const tg = window.Telegram.WebApp;
    tg.ready();
    tg.expand();

    // Загружаем данные
    loadProducts();
    loadStoreLocation();
    loadCategories();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/products`);
      setProducts(response.data);
    } catch (error) {
      console.error('Ошибка загрузки продуктов:', error);
    }
  };

  const loadStoreLocation = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/store-location`);
      setStoreLocation(response.data);
    } catch (error) {
      console.error('Ошибка загрузки локации:', error);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/categories`);
      setCategories(['Все', ...response.data]);
    } catch (error) {
      console.error('Ошибка загрузки категорий:', error);
    }
  };

  const filteredProducts = selectedCategory === 'Все' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="app">
     <header className="header">
  <img src="/logo.png" alt="Дары Беларуси" className="logo" />
  <h1>Дары Беларуси</h1>
</header>

      <div className="tabs">
        <button 
          className={activeTab === 'products' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('products')}
        >
          📦 Каталог
        </button>
        <button 
          className={activeTab === 'map' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('map')}
        >
          📍 Как добраться
        </button>
      </div>

      {activeTab === 'products' ? (
        <>
          <div className="categories">
            {categories.map(cat => (
              <button
                key={cat}
                className={selectedCategory === cat ? 'category-btn active' : 'category-btn'}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <ProductList products={filteredProducts} />
        </>
      ) : (
        <StoreMap location={storeLocation} />
      )}
    </div>
  );
}

export default App;