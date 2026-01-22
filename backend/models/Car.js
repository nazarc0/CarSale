// Імпортуємо DataTypes для визначення типів полів та sequelize для доступу до бази даних
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database"); // Імпортуємо налаштування підключення до бази даних

// Визначаємо модель "Car" для таблиці автомобілів
const Car = sequelize.define("Car", {
    // Поле manufacturer (виробник автомобіля)
    manufacturer: {
        type: DataTypes.STRING, // Тип поля: рядок
        allowNull: false, // Поле обов'язкове (не може бути null)
    },
    // Поле model (модель автомобіля)
    model: {
        type: DataTypes.STRING, // Тип поля: рядок
        allowNull: false, // Поле обов'язкове
    },
    // Поле price (ціна автомобіля)
    price: {
        type: DataTypes.INTEGER, // Тип поля: ціле число
        allowNull: false, // Поле обов'язкове
    },
    // Поле city (місто, де продається автомобіль)
    city: {
        type: DataTypes.STRING, // Тип поля: рядок
        allowNull: false, // Поле обов'язкове
    },
    // Поле year (рік випуску автомобіля)
    year: {
        type: DataTypes.INTEGER, // Тип поля: ціле число
        allowNull: false, // Поле обов'язкове
    },
    // Поле fuel (тип палива)
    fuel: {
        type: DataTypes.STRING, // Тип поля: рядок
        allowNull: false, // Поле обов'язкове
    },
    // Поле mileage (пробіг автомобіля)
    mileage: {
        type: DataTypes.INTEGER, // Тип поля: ціле число
        allowNull: false, // Поле обов'язкове
    },
    // Поле engine (об'єм двигуна)
    engine: {
        type: DataTypes.FLOAT, // Тип поля: число з плаваючою крапкою
        allowNull: false, // Поле обов'язкове
    },
    // Поле power (потужність двигуна)
    power: {
        type: DataTypes.INTEGER, // Тип поля: ціле число
        allowNull: false, // Поле обов'язкове
    },
    // Поле image (шлях до зображення автомобіля)
    image: {
        type: DataTypes.STRING, // Тип поля: рядок
        allowNull: true, // Поле необов'язкове (може бути null)
    },
    // Поле sellerId (ідентифікатор продавця)
    sellerId: {
        type: DataTypes.INTEGER, // Тип поля: ціле число
        references: { // Зв'язок із таблицею користувачів (Users)
            model: "Users", // Таблиця, на яку посилається поле
            key: "id", // Поле в таблиці Users
        },
    },
});

// Експортуємо модель Car для використання в інших частинах програми
module.exports = { Car };
