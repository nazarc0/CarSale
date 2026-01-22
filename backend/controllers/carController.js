// Імпортуємо модуль Op для операторів запитів та модель Car
const { Op } = require("sequelize");
const { Car } = require("../models/Car");

// Функція для створення нового автомобіля
const createCar = async (req, res) => {
    try {
        // Отримуємо дані автомобіля з тіла запиту
        const { manufacturer, model, price, city, year, fuel, mileage, engine, power, sellerId } = req.body;
        // Перевіряємо, чи було завантажено файл (зображення)
        const image = req.file ? `/uploads/${req.file.filename}` : null;

        // Створюємо запис у базі даних
        const car = await Car.create({
            manufacturer,
            model,
            price,
            city,
            year,
            fuel,
            mileage,
            engine,
            power,
            sellerId,
            image,
        });

        // Повертаємо відповідь із щойно створеним автомобілем
        res.status(201).json(car);
    } catch (err) {
        // Логування помилки та повернення відповіді з кодом 500
        console.error("Помилка створення авто:", err);
        res.status(500).json({ error: "Внутрішня помилка сервера" });
    }
};

// Функція для отримання списку всіх автомобілів
const getCars = async (req, res) => {
    try {
        // Отримуємо всі записи автомобілів із бази даних
        const cars = await Car.findAll();
        // Додаємо повний URL до зображення для кожного автомобіля
        const carsWithImages = cars.map((car) => ({
            ...car.toJSON(),
            image: car.image ? `${req.protocol}://${req.get("host")}${car.image}` : null,
        }));

        // Повертаємо список автомобілів
        res.status(200).json(carsWithImages);
    } catch (err) {
        // Логування помилки та повернення відповіді з кодом 500
        console.error("Помилка завантаження авто:", err);
        res.status(500).send("Помилка завантаження авто.");
    }
};

// Функція для отримання автомобілів конкретного продавця
const getUserCars = async (req, res) => {
    try {
        // Отримуємо sellerId із параметрів запиту
        const { sellerId } = req.params;
        // Знаходимо всі автомобілі, які належать цьому продавцю
        const cars = await Car.findAll({ where: { sellerId } });

        // Додаємо повний URL до зображення для кожного автомобіля
        const carsWithImages = cars.map((car) => ({
            ...car.toJSON(),
            image: car.image ? `${req.protocol}://${req.get("host")}${car.image}` : null,
        }));

        // Повертаємо список автомобілів
        res.status(200).json(carsWithImages);
    } catch (err) {
        // Логування помилки та повернення відповіді з кодом 500
        console.error("Помилка завантаження авто користувача:", err);
        res.status(500).send("Помилка завантаження авто користувача.");
    }
};

// Функція для отримання автомобіля за його ID
const getCarById = async (req, res) => {
    try {
        // Отримуємо id автомобіля з параметрів запиту
        const { id } = req.params;
        // Знаходимо автомобіль за його первинним ключем (ID)
        const car = await Car.findByPk(id);

        // Якщо автомобіль не знайдено, повертаємо 404
        if (!car) {
            return res.status(404).json({ error: "Авто не знайдено" });
        }

        // Додаємо повний URL до зображення автомобіля
        const carWithImage = {
            ...car.toJSON(),
            image: car.image ? `${req.protocol}://${req.get("host")}${car.image}` : null,
        };

        // Повертаємо інформацію про автомобіль
        res.status(200).json(carWithImage);
    } catch (err) {
        // Логування помилки та повернення відповіді з кодом 500
        console.error("Помилка завантаження авто:", err);
        res.status(500).send("Помилка завантаження авто.");
    }
};

// Функція для пошуку автомобілів за різними критеріями
const searchCars = async (req, res) => {
    // Отримуємо критерії пошуку з запиту
    const { manufacturer, model, year, fuel, mileage, price } = req.query;

    try {
        // Ініціалізація об'єкта для фільтрів
        const filters = {};
        if (manufacturer) filters.manufacturer = { [Op.iLike]: `%${manufacturer}%` }; // Пошук по частковому збігу
        if (model) filters.model = { [Op.iLike]: `%${model}%` };
        if (year) filters.year = parseInt(year); // Конвертація року у число
        if (fuel) filters.fuel = { [Op.iLike]: `%${fuel}%` };
        if (mileage) filters.mileage = { [Op.lte]: parseInt(mileage) }; // Пробіг <= введене значення
        if (price) filters.price = { [Op.lte]: parseInt(price) }; // Ціна <= введене значення

        // Знаходимо автомобілі, які відповідають фільтрам
        const cars = await Car.findAll({ where: filters });

        // Додаємо повний URL до зображення для кожного автомобіля
        const carsWithImages = cars.map((car) => ({
            ...car.toJSON(),
            image: car.image ? `${req.protocol}://${req.get("host")}${car.image}` : null,
        }));

        // Якщо жоден автомобіль не знайдено, повертаємо 404
        if (carsWithImages.length === 0) {
            return res.status(404).json({ message: "Не знайдено авто за даними критеріями." });
        }

        // Повертаємо список знайдених автомобілів
        res.status(200).json(carsWithImages);
    } catch (err) {
        // Логування помилки та повернення відповіді з кодом 500
        console.error("Помилка пошуку авто:", err);
        res.status(500).send("Помилка пошуку авто.");
    }
};

// Експортуємо всі функції для використання в інших модулях
module.exports = { createCar, getCars, getUserCars, getCarById, searchCars };
