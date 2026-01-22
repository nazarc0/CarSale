// Імпортуємо необхідні модулі
const express = require("express");
const { Car } = require("../models/Car"); // Імпортуємо модель Car для роботи з таблицею автомобілів

// Створюємо маршрутизатор Express
const router = express.Router();

// Маршрут для отримання всіх авто
router.get("/cars", async (req, res) => {
    try {
        // Отримуємо всі записи з таблиці Car
        const cars = await Car.findAll();
        // Повертаємо список авто у форматі JSON
        res.json(cars);
    } catch (err) {
        // Обробляємо помилки, якщо щось пішло не так
        res.status(500).send("Error retrieving cars."); // Повертаємо відповідь з кодом 500
    }
});

// Маршрут для створення нового авто
router.post("/cars", async (req, res) => {
    try {
        // Створюємо новий запис у таблиці Car з даними з тіла запиту
        const car = await Car.create(req.body);
        // Повертаємо створений запис із кодом 201 (Created)
        res.status(201).json(car);
    } catch (err) {
        // Обробляємо помилки, якщо щось пішло не так
        res.status(500).send("Error creating car."); // Повертаємо відповідь з кодом 500
    }
});

// Експортуємо маршрутизатор для використання в інших частинах програми
module.exports = router;
