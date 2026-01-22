// Імпортуємо DataTypes для визначення типів полів і sequelize для доступу до бази даних
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database"); // Імпортуємо конфігурацію бази даних

// Визначаємо модель "User" для таблиці користувачів
const User = sequelize.define("User", {
    // Поле name (ім'я користувача)
    name: {
        type: DataTypes.STRING, // Тип поля: рядок
        allowNull: false, // Поле обов'язкове (не може бути null)
    },
    // Поле lastName (прізвище користувача)
    lastName: {
        type: DataTypes.STRING, // Тип поля: рядок
        allowNull: true, // Поле необов'язкове
    },
    // Поле email (електронна пошта користувача)
    email: {
        type: DataTypes.STRING, // Тип поля: рядок
        allowNull: false, // Поле обов'язкове
        unique: true, // Значення має бути унікальним (наприклад, для аутентифікації)
    },
    // Поле phone (номер телефону користувача)
    phone: {
        type: DataTypes.STRING, // Тип поля: рядок
        allowNull: true, // Поле необов'язкове
    },
    // Поле city (місто користувача)
    city: {
        type: DataTypes.STRING, // Тип поля: рядок
        allowNull: true, // Поле необов'язкове
    },
    // Поле password (пароль користувача)
    password: {
        type: DataTypes.STRING, // Тип поля: рядок
        allowNull: false, // Поле обов'язкове
    },
    // Поле profileImage (зображення профілю користувача)
    profileImage: {
        type: DataTypes.STRING, // Тип поля: рядок (шлях до зображення)
        allowNull: true, // Поле необов'язкове
    },
});

// Експортуємо модель User для використання в інших частинах програми
module.exports = User;
