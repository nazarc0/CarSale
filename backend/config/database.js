// Імпорт класу Sequelize із бібліотеки sequelize
const { Sequelize } = require("sequelize");
// Імпорт бібліотеки dotenv для роботи зі змінними середовища з .env файлу
require("dotenv").config();

// Перевірка, чи вказано змінну DATABASE_URL у файлі .env
if (!process.env.DATABASE_URL) {
    // Виведення повідомлення про помилку, якщо DATABASE_URL не визначено
    console.error("Помилка: DATABASE_URL не визначено в .env файлі");
    // Завершення роботи програми з кодом помилки 1
    process.exit(1);
}

// Ініціалізація об'єкта Sequelize для підключення до бази даних
const sequelize = new Sequelize(process.env.DATABASE_URL, {
    // Вказуємо, що використовується PostgreSQL як база даних
    dialect: "postgres",
    // Налаштування для роботи через SSL, якщо це необхідно
    dialectOptions: {
        ssl: process.env.DB_SSL === "true"
            ? { require: true, rejectUnauthorized: false } // Використання SSL, якщо DB_SSL === "true"
            : false, // Без SSL
    },
    // Вимкнення SQL-логів у консолі для зручності
    logging: false,
});

// Асинхронна функція для перевірки підключення до бази даних
(async () => {
    try {
        // Спроба встановити з'єднання з базою даних
        await sequelize.authenticate();
        // Виведення повідомлення, якщо підключення успішне
        console.log("Підключення до бази даних успішне");
    } catch (err) {
        // Виведення повідомлення про помилку у випадку невдачі
        console.error("Помилка підключення до бази даних:", err);
        // Завершення роботи програми з кодом помилки 1
        process.exit(1);
    }
})();

// Експортуємо об'єкт sequelize для використання в інших частинах програми
module.exports = sequelize;
