// Імпортуємо необхідні модулі
const express = require("express");
const multer = require("multer");
const { register, login } = require("../controllers/authController"); // Імпортуємо функції реєстрації та логіну
const authMiddleware = require("../middleware/authMiddleware"); // Імпортуємо middleware для перевірки авторизації
const User = require("../models/User"); // Імпортуємо модель User для роботи з таблицею користувачів

// Створюємо маршрутизатор Express
const router = express.Router();

// Налаштування multer для завантаження файлів
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/"); // Вказуємо папку для збереження завантажених файлів
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`); // Формуємо унікальне ім'я файлу
    },
});
const upload = multer({ storage }); // Створюємо middleware для завантаження файлів

// Маршрут для реєстрації користувача
router.post("/register", register);

// Маршрут для логіну користувача
router.post("/login", login);

// Маршрут для отримання профілю користувача
router.get("/profile", authMiddleware, async (req, res) => {
    try {
        const user = await User.findByPk(req.user.userId); // Знаходимо користувача за його ID
        if (!user) {
            return res.status(404).json({ error: "Користувача не знайдено" }); // Якщо користувача не знайдено, повертаємо 404
        }
        res.json(user); // Повертаємо дані користувача
    } catch (err) {
        console.error(err); // Логування помилки
        res.status(500).json({ error: "Помилка сервера" }); // Повертаємо відповідь із кодом 500
    }
});

// Маршрут для оновлення профілю користувача
router.put("/profile", authMiddleware, upload.single("profileImage"), async (req, res) => {
    const { name, lastName, email, phone, city } = req.body; // Отримуємо дані для оновлення з тіла запиту

    try {
        const user = await User.findByPk(req.user.userId); // Знаходимо користувача за його ID
        if (!user) {
            return res.status(404).json({ error: "Користувача не знайдено" }); // Якщо користувача не знайдено, повертаємо 404
        }

        // Оновлюємо дані користувача, якщо вони присутні в запиті
        user.name = name || user.name;
        user.lastName = lastName || user.lastName;
        user.email = email || user.email;
        user.phone = phone || user.phone;
        user.city = city || user.city;

        // Якщо завантажено зображення, оновлюємо поле profileImage
        if (req.file) {
            user.profileImage = req.file.path;
        }

        await user.save(); // Зберігаємо зміни в базі даних

        res.json({ message: "Профіль оновлено успішно", user }); // Повертаємо успішну відповідь із оновленими даними
    } catch (err) {
        console.error(err); // Логування помилки
        res.status(500).json({ error: "Помилка сервера" }); // Повертаємо відповідь із кодом 500
    }
});

// Експортуємо маршрутизатор для використання в інших частинах програми
module.exports = router;
