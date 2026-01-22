// Імпортуємо DataTypes для визначення типів полів та sequelize для доступу до бази даних
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database"); // Імпортуємо налаштування підключення до бази даних

// Визначаємо модель "Favorite" для таблиці обраних автомобілів
const Favorite = sequelize.define("Favorite", {
    // Поле userId (ідентифікатор користувача)
    userId: {
        type: DataTypes.INTEGER, // Тип поля: ціле число
        allowNull: false, // Поле обов'язкове (не може бути null)
    },
    // Поле carId (ідентифікатор автомобіля)
    carId: {
        type: DataTypes.INTEGER, // Тип поля: ціле число
        allowNull: false, // Поле обов'язкове
    },
});

// Експортуємо модель Favorite для використання в інших частинах програми
module.exports = Favorite;
