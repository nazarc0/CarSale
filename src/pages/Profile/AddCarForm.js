import React, { useState } from "react";
import axios from "axios";
import "./AddCarForm.css"; // Ізольовані стилі

const AddCarForm = ({ onCarAdded }) => {
    const [formData, setFormData] = useState({
        manufacturer: "",
        model: "",
        price: "",
        city: "",
        year: "",
        fuel: "",
        mileage: "",
        engine: "",
        power: "",
        image: null,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = (e) => {
        setFormData({ ...formData, image: e.target.files[0] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const sellerId = 1; // Замінити на ID поточного користувача
        const data = new FormData();
        Object.keys(formData).forEach((key) => {
            data.append(key, formData[key]);
        });
        data.append("sellerId", sellerId);

        try {
            await axios.post("http://localhost:5000/api/cars", data, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            onCarAdded();
        } catch (error) {
            console.error("Помилка створення автомобіля:", error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="add-car-form">
            <input name="manufacturer" placeholder="Виробник" onChange={handleChange} required />
            <input name="model" placeholder="Модель" onChange={handleChange} required />
            <input name="price" type="number" placeholder="Ціна" onChange={handleChange} required />
            <input name="city" placeholder="Місто" onChange={handleChange} required />
            <input name="year" type="number" placeholder="Рік випуску" onChange={handleChange} required />
            <input name="fuel" placeholder="Тип палива" onChange={handleChange} required />
            <input name="mileage" type="number" placeholder="Пробіг" onChange={handleChange} required />
            <input name="engine" type="number" step="0.1" placeholder="Об'єм двигуна" onChange={handleChange} required />
            <input name="power" type="number" placeholder="Потужність" onChange={handleChange} required />
            <input type="file" onChange={handleFileChange} required />
            <button type="submit">Додати авто</button>
        </form>
    );
};

export default AddCarForm;
