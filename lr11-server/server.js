import express from 'express';
import path from 'node:path';

const app = express();
const PORT = Number(process.env.PORT) || 3009;

// Дані в пам'яті процесу (до ЛР № 12) — щонайменше 5 записів для /api/drinks
const drinks = [
  { id: 1, name: 'Еспресо', category: 'Класика', price: 45 },
  { id: 2, name: 'Капучино', category: 'Молочні', price: 65 },
  { id: 3, name: 'Лате Карамель', category: 'Авторські', price: 75 },
  { id: 4, name: 'Флет Вайт', category: 'Молочні', price: 70 },
  { id: 5, name: 'Айс Лате Ваніль', category: 'Холодні', price: 80 },
  { id: 6, name: 'Фільтр-кава Ефіопія', category: 'Альтернатива', price: 60 },
];

let nextId = drinks.length + 1;

// 1. Middleware логування (Тип 1: ISO-час, метод, URL) — підключається найпершим
function logger(req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
    void ms;
  });
  next();
}

app.use(logger);

// 2. Розбір JSON та роздача статичних файлів із public/
app.use(express.json());
app.use(express.static(path.join(import.meta.dirname, 'public')));

// 3. Список напоїв із пошуком ?q= за першим текстовим полем (name)
app.get('/api/drinks', (req, res) => {
  const { q } = req.query;
  if (q) {
    const search = String(q).trim().toLowerCase();
    const result = drinks.filter((d) => d.name.toLowerCase().includes(search));
    return res.json(result);
  }
  res.json(drinks);
});

// 4. Отримання одного напою за :id
app.get('/api/drinks/:id', (req, res) => {
  const id = Number(req.params.id);
  const drink = drinks.find((d) => d.id === id);
  if (!drink) {
    return res.status(404).json({ error: `Напій з id=${req.params.id} не знайдено` });
  }
  res.json(drink);
});

// 5. Створення нового напою з валідацією полів та типів
app.post('/api/drinks', (req, res) => {
  const { name, category, price } = req.body ?? {};

  if (
    typeof name !== 'string' ||
    name.trim() === '' ||
    typeof category !== 'string' ||
    category.trim() === ''
  ) {
    return res.status(400).json({
      error: "Поля name і category є обов'язковими і мають бути непорожніми рядками",
    });
  }

  if (typeof price !== 'number' || !Number.isFinite(price) || price <= 0) {
    return res.status(400).json({
      error: "Поле price є обов'язковим і має бути додатним числом (тип number)",
    });
  }

  const newDrink = {
    id: nextId++,
    name: name.trim(),
    category: category.trim(),
    price,
  };

  drinks.push(newDrink);
  res.status(201).json(newDrink);
});

// 6. Тестовий маршрут для перевірки статусу 500
app.get('/api/error', () => {
  throw new Error('Тестова помилка сервера');
});

// 7. Обробка неіснуючих маршрутів (404) та централізований обробник помилок
app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не знайдено', path: req.originalUrl });
});

app.use((err, req, res, next) => {
  console.error(err);
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Некоректний JSON у тілі запиту' });
  }
  const status = err.status ?? 500;
  res.status(status).json({
    error: status === 500 ? 'Внутрішня помилка сервера' : err.message,
  });
});

app.listen(PORT, () => {
  console.log(`Сервер запущено: http://localhost:${PORT}`);
});