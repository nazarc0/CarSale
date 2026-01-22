// Імпорт бібліотеки bcryptjs для хешування паролів
const bcrypt = require("bcryptjs");
// Імпорт бібліотеки jsonwebtoken для створення токенів авторизації
const jwt = require("jsonwebtoken");
// Імпорт моделі User для роботи з таблицею користувачів у базі даних
const User = require("../models/User");

// Реєстрація нового користувача
const register = async (req, res) => {
    // Отримання даних із запиту
    const { name, email, password, phone, city } = req.body;

    try {
        // Перевірка, чи існує користувач із таким самим email
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            // Якщо користувач уже існує, повертаємо помилку
            return res.status(400).json({ error: "Email вже існує" });
        }

        // Хешування пароля для безпеки
        const hashedPassword = await bcrypt.hash(password, 10);

        // Створення нового користувача у базі даних
        const user = await User.create({ name, email, password: hashedPassword, phone, city });

        // Створення JWT токена для нового користувача
        const token = jwt.sign(
            { userId: user.id }, // Дані для токена
            process.env.JWT_SECRET, // Секретний ключ для підпису
            { expiresIn: "1h" } // Час дії токена
        );

        // Повертаємо успішну відповідь із токеном
        res.status(201).json({ message: "Користувач успішно зареєстрований", token });
    } catch (err) {
        // Обробка помилок
        console.error(err);
        res.status(500).json({ error: "Помилка при створенні користувача" });
    }
};

// Вхід користувача
const login = async (req, res) => {
    // Отримання email та пароля із запиту
    const { email, password } = req.body;

    try {
        // Пошук користувача за email
        const user = await User.findOne({ where: { email } });

        if (!user) {
            // Якщо користувача не знайдено, повертаємо помилку
            return res.status(400).json({ error: "Користувача не знайдено" });
        }

        // Перевірка, чи співпадає пароль із хешем у базі даних
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            // Якщо паролі не співпадають, повертаємо помилку
            return res.status(400).json({ error: "Невірні дані для входу" });
        }

        // Створення JWT токена для авторизації
        const token = jwt.sign(
            { userId: user.id }, // Дані для токена
            process.env.JWT_SECRET, // Секретний ключ для підпису
            { expiresIn: "1h" } // Час дії токена
        );

        // Повертаємо успішну відповідь із токеном
        res.json({ message: "Успішний вхід", token });
    } catch (err) {
        // Обробка помилок
        console.error(err);
        res.status(500).json({ error: "Помилка при вході" });
    }
};

// Експортуємо функції register і login для використання в інших частинах програми
module.exports = { register, login };
