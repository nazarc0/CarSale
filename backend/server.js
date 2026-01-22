const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const carRoutes = require("./routes/carRoutes");
const sequelize = require("./config/database");
const path = require("path");
const fs = require("fs");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Перевірка та створення папки для завантажень
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
}

// Налаштування CORS
app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
}));

app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // Доступ до завантажених файлів

// Підключення маршрутів
app.use("/api/auth", authRoutes);
app.use("/api/cars", carRoutes);

// Синхронізація з базою даних
sequelize
    .sync({ alter: true })
    .then(() => console.log("База даних успішно синхронізована"))
    .catch((err) => console.log("Помилка синхронізації бази даних:", err));

// Обробка невірних маршрутів
app.use((req, res, next) => {
    res.status(404).json({ error: "Маршрут не знайдено" });
});

// Обробка помилок
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "Внутрішня помилка сервера" });
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Сервер запущено на порту ${PORT}`);
});
