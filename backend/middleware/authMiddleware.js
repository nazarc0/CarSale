// Імпортуємо бібліотеку jsonwebtoken для роботи з JWT
const jwt = require("jsonwebtoken");

// Middleware для перевірки авторизації
const authMiddleware = (req, res, next) => {
    // Отримуємо токен із заголовка Authorization (формат: "Bearer <token>")
    const token = req.headers.authorization?.split(" ")[1];

    // Перевіряємо, чи є токен
    if (!token) {
        // Якщо токен відсутній, повертаємо відповідь із кодом 401 (Unauthorized)
        return res.status(401).json({ error: "Немає токену, авторизація відхилена" });
    }

    try {
        // Перевіряємо дійсність токену за допомогою секретного ключа
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // Додаємо розшифровану інформацію (наприклад, userId) у запит
        req.user = decoded;
        // Передаємо управління наступному middleware або маршруту
        next();
    } catch (err) {
        // Якщо токен недійсний або виникла помилка, повертаємо відповідь із кодом 401
        res.status(401).json({ error: "Токен недійсний" });
    }
};

// Експортуємо middleware для використання в інших частинах програми
module.exports = authMiddleware;
