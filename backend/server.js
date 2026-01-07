const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
// Раздаём статические файлы (изображения)
app.use('/images', express.static('public/images'));

// Данные магазина
const storeLocation = {
  name: "Дары Беларуси",
  address: "13-й квартал, 5, массив Юнусабад,",
  coordinates: {
    lat: 41.372406,  // Координаты Ташкента (можешь поменять на свои)
    lng:  69.295358
  }
};

// Каталог продуктов
const products = [
  {
    id: 1,
    name: "Молоко",
    category: "Молочные продукты",
    price: 15000,
    image: "/images/milk.jpg",
    description: "Свежее молоко 1л"
  },
  {
    id: 2,
    name: "Хлеб",
    category: "Хлебобулочные",
    price: 5000,
    image: "/images/bread.jpg",
    description: "Свежий белый хлеб"
  },
  {
    id: 3,
    name: "Яблоки",
    category: "Фрукты",
    price: 20000,
    image: "/images/apples.jpg",
    description: "Красные яблоки, 1кг"
  },
  {
    id: 4,
    name: "Помидоры",
    category: "Овощи",
    price: 18000,
    image: "/images/tomatoes.jpg",
    description: "Свежие помидоры, 1кг"
  },
  {
    id: 5,
    name: "Сыр",
    category: "Молочные продукты",
    price: 45000,
    image: "/images/cheese.jpg",
    description: "Твёрдый сыр, 500г"
  },
  {
    id: 6,
    name: "Бананы",
    category: "Фрукты",
    price: 25000,
    image: "/images/bananas.jpg",
    description: "Спелые бананы, 1кг"
  }
];

// API endpoints
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'Продукт не найден' });
  }
});

app.get('/api/store-location', (req, res) => {
  res.json(storeLocation);
});

app.get('/api/categories', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json(categories);
});

app.listen(PORT, () => {
  console.log(`Backend запущен на порту ${PORT}`);
});
