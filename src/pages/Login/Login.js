import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import logo from "../../photo/logo.png"; // Імпорт логотипа
import background from "../../photo/back.jpg"; // Імпорт фону

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        name: "",
        lastName: "",
        email: "",
        phone: "",
        password: "",
        city: "",
    });
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("authToken");
        if (token) {
            navigate("/profile");
        }
    }, [navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:5000/api/auth/login", {
                email: formData.email,
                password: formData.password,
            });
            localStorage.setItem("authToken", response.data.token);
            setMessage("Успішний вхід!");
            navigate("/profile");
        } catch (err) {
            setError("Невірні дані для входу");
        }
    };

    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:5000/api/auth/register", {
                name: formData.name,
                lastName: formData.lastName,
                email: formData.email,
                phone: formData.phone,
                password: formData.password,
                city: formData.city,
            });
            localStorage.setItem("authToken", response.data.token);
            setMessage("Успішна реєстрація!");
            navigate("/profile");
        } catch (err) {
            setError("Помилка реєстрації");
        }
    };

    return (
        <div
            className="login-page"
            style={{
                backgroundImage: `url(${background})`, // Додаємо фон
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
            }}
        >
            {/* Верхня панель */}
            <header className="header">
                <div className="logo-container" onClick={() => navigate("/")}>
                    <img
                        src={logo} // Використовуємо локальний логотип
                        alt="CarSale Logo"
                        className="logo"
                    />
                    <h1 className="site-title">CarSale</h1>
                </div>
            </header>

            {/* Основний блок */}
            <div className="login-container">
                <div className="login-modal">
                    <div className="login-tabs">
                        <button
                            className={`tab-button ${isLogin ? "active" : ""}`}
                            onClick={() => setIsLogin(true)}
                        >
                            Вхід
                        </button>
                        <button
                            className={`tab-button ${!isLogin ? "active" : ""}`}
                            onClick={() => setIsLogin(false)}
                        >
                            Реєстрація
                        </button>
                    </div>
                    {isLogin ? (
                        <div className="login-content">
                            <h2>Вхід</h2>
                            <form onSubmit={handleLoginSubmit}>
                                <div className="input-group">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="input-group">
                                    <label>Пароль</label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <button type="submit" className="submit-button">
                                    Увійти
                                </button>
                            </form>
                            {message && <p className="message">{message}</p>}
                            {error && <p className="error">{error}</p>}
                        </div>
                    ) : (
                        <div className="login-content">
                            <h2>Реєстрація</h2>
                            <form onSubmit={handleRegisterSubmit}>
                                <div className="input-group">
                                    <label>Ім'я</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="input-group">
                                    <label>Прізвище</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="input-group">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="input-group">
                                    <label>Телефон</label>
                                    <input
                                        type="text"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="input-group">
                                    <label>Місто</label>
                                    <input
                                        type="text"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="input-group">
                                    <label>Пароль</label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <button type="submit" className="submit-button">
                                    Зареєструватися
                                </button>
                            </form>
                            {message && <p className="message">{message}</p>}
                            {error && <p className="error">{error}</p>}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Login;
