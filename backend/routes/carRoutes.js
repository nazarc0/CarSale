// Імпортуємо необхідні модулі
const express = require("express");
const multer = require("multer");
const { createCar, getCars, getUserCars, getCarById, searchCars } = require("../controllers/carController"); // Імпортуємо функції контролера для роботи з авто

// Створюємо маршрутизатор Express
const router = express.Router();

// Налаштування multer для завантаження файлів
const storage = multer.diskStorage({
    // Вказуємо папку для збереження файлів
    destination: (req, file, cb) => {
        cb(null, "uploads/"); // Файли будуть збережені в папці uploads
    },
    // Генеруємо унікальне ім'я файлу
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname); // Додаємо мітку часу до оригінального імені файлу
    },
});

// Ініціалізуємо multer з використанням налаштувань
const upload = multer({ storage });

// Маршрут для створення нового авто
// Завантажуємо одне зображення (поле "image") і передаємо управління функції createCar
router.post("/", upload.single("image"), createCar);

// Маршрут для отримання списку всіх авто
router.get("/", getCars);

// Маршрут для отримання авто конкретного користувача за його sellerId
router.get("/user/:sellerId", getUserCars);

// Маршрут для пошуку авто за фільтром
router.get("/search", searchCars);

// Маршрут для отримання конкретного авто за його id
router.get("/:id", getCarById);

// Експортуємо маршрутизатор для використання в інших частинах програми
module.exports = router;
