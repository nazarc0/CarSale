import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./SalePage.css";
import logo from "../../photo/logo.png"; // Імпорт логотипа
import background from "../../photo/back.jpg"; // Імпорт фону

const SalePage = () => {
    const { id } = useParams(); // Отримання ID автомобіля з URL
    const navigate = useNavigate();
    const [carDetails, setCarDetails] = useState(null); // Ініціалізація стану для даних автомобіля
    const [loading, setLoading] = useState(true); // Стан завантаження
    const [error, setError] = useState(null); // Стан помилки

    useEffect(() => {
        const fetchCarDetails = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/cars/${id}`);
                setCarDetails(response.data);
            } catch (err) {
                console.error("Помилка завантаження деталей авто:", err);
                setError("Не вдалося завантажити дані автомобіля.");
            } finally {
                setLoading(false);
            }
        };

        fetchCarDetails();
    }, [id]);

    if (loading) {
        return <div>Завантаження...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    if (!carDetails) {
        return <div>Дані автомобіля недоступні.</div>;
    }

    return (
        <div
            className="sale-page-container"
            style={{
                backgroundImage: `url(${background})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "100vh",
                padding: "20px",
            }}
        >
            {/* Верхня панель */}
            <header className="header">
                <div className="logo-container" onClick={() => navigate("/")}>
                    <img src={logo} alt="CarSale Logo" className="logo" />
                    <h1 className="site-title">CarSale</h1>
                </div>
            </header>

            <div className="sale-content">
                <div className="sale-card">
                    {/* Фото авто */}
                    <div className="car-main-image">
                        <img
                            src={carDetails.image || "/placeholder-image.png"}
                            alt="Car"
                            className="car-image"
                            onError={(e) => (e.target.src = "/placeholder-image.png")}
                        />
                    </div>

                    {/* Інформація про авто */}
                    <div className="sale-details">
                        <h2>{carDetails.title || "Автомобіль на продажі"}</h2>
                        <h3 className="car-price">{carDetails.price ? `${carDetails.price} $` : "Ціна не вказана"}</h3>

                        <div className="car-info">
                            <p><strong>Виробник:</strong> {carDetails.manufacturer || "Невідомо"}</p>
                            <p><strong>Модель:</strong> {carDetails.model || "Невідомо"}</p>
                            <p><strong>Місто:</strong> {carDetails.city || "Невідомо"}</p>
                            <p><strong>Рік:</strong> {carDetails.year || "Невідомо"}</p>
                            <p><strong>Тип палива:</strong> {carDetails.fuel || "Невідомо"}</p>
                            <p><strong>Пробіг:</strong> {carDetails.mileage ? `${carDetails.mileage} км` : "Невідомо"}</p>
                            <p><strong>Трансмісія:</strong> {carDetails.transmission || "Невідомо"}</p>
                            <p><strong>Об'єм двигуна:</strong> {carDetails.engine ? `${carDetails.engine} L` : "Невідомо"}</p>
                            <p><strong>Потужність:</strong> {carDetails.power ? `${carDetails.power} к.с.` : "Невідомо"}</p>
                        </div>

                        <div className="seller-info">
                            <p><strong>Продавець:</strong> {carDetails.seller || "Інформація недоступна"}</p>
                            <p><strong>Телефон:</strong> {carDetails.phone || "Невідомо"}</p>
                        </div>

                        <div className="action-buttons">
                            <button className="favorite-button">⭐ Додати до обраних</button>
                            <button className="contact-button">Написати повідомлення</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SalePage;
