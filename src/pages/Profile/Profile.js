import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AddCarForm from "./AddCarForm";
import "./Profile.css";
import logo from "../../photo/logo.png"; // Імпорт логотипа
import background from "../../photo/back.jpg"; // Імпорт фону

const Profile = () => {
    const [activeTab, setActiveTab] = useState("myCars");
    const [user, setUser] = useState({
        name: "",
        lastName: "",
        email: "",
        phone: "",
        city: "",
        profileImage: "",
    });
    const [cars, setCars] = useState([]);
    const [showAddCarForm, setShowAddCarForm] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [message, setMessage] = useState("");
    const [profileImage, setProfileImage] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUserData = async () => {
            const token = localStorage.getItem("authToken");
            if (!token) {
                navigate("/login");
                return;
            }

            try {
                const response = await axios.get("http://localhost:5000/api/auth/profile", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                setUser(response.data);
            } catch (err) {
                console.error(err);
                navigate("/login");
            }
        };

        const fetchUserCars = async () => {
            const token = localStorage.getItem("authToken");
            try {
                const response = await axios.get("http://localhost:5000/api/cars/user/1", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                setCars(response.data);
            } catch (err) {
                console.error("Помилка завантаження авто:", err);
            }
        };

        fetchUserData();
        fetchUserCars();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("authToken");
        navigate("/login");
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser((prevUser) => ({ ...prevUser, [name]: value }));
    };

    const handleImageChange = (e) => {
        setProfileImage(e.target.files[0]);
    };

    const handleSaveProfile = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("authToken");

        const formData = new FormData();
        formData.append("name", user.name);
        formData.append("lastName", user.lastName);
        formData.append("email", user.email);
        formData.append("phone", user.phone);
        formData.append("city", user.city);

        if (profileImage) {
            formData.append("profileImage", profileImage);
        }

        try {
            const response = await axios.put("http://localhost:5000/api/auth/profile", formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data",
                },
            });

            setUser(response.data.user);
            setMessage("Профіль успішно оновлено");
            setEditMode(false);
        } catch (err) {
            console.error("Помилка при оновленні профілю", err);
            setMessage("Помилка при оновленні профілю");
        }
    };

    const handleCarAdded = async () => {
        const token = localStorage.getItem("authToken");
        try {
            const response = await axios.get("http://localhost:5000/api/cars/user/1", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setCars(response.data);
            setShowAddCarForm(false);
        } catch (err) {
            console.error("Помилка оновлення списку авто:", err);
        }
    };

    const handleViewDetails = (carId) => {
        navigate(`/sale/${carId}`);
    };

    const renderContent = () => {
        switch (activeTab) {
            case "myCars":
                return (
                    <div className="tab-content">
                        <h3>Мої авто</h3>
                        <button
                            className="add-car-button"
                            onClick={() => setShowAddCarForm(!showAddCarForm)}
                        >
                            {showAddCarForm ? "Скасувати" : "Додати авто"}
                        </button>
                        {showAddCarForm && (
                            <div className="add-car-form-container">
                                <AddCarForm onCarAdded={handleCarAdded} />
                            </div>
                        )}
                        {cars.length > 0 ? (
                            <ul className="car-list">
                                {cars.map((car) => (
                                    <li key={car.id} className="car-item" onClick={() => handleViewDetails(car.id)}>
                                        <div className="car-details">
                                            <h4>{car.manufacturer || "Виробник не вказано"}</h4>
                                            <p><strong>Модель:</strong> {car.model}</p>
                                            <p><strong>Ціна:</strong> {car.price} $</p>
                                            <p><strong>Місто:</strong> {car.city}</p>
                                            <p><strong>Рік:</strong> {car.year}</p>
                                            <p><strong>Пробіг:</strong> {car.mileage} км</p>
                                        </div>
                                        <div className="car-image-container">
                                            <img
                                                src={car.image || "/placeholder-image.png"}
                                                alt={car.manufacturer || "Зображення автомобіля"}
                                                className="car-image"
                                                onError={(e) => (e.target.src = "/placeholder-image.png")}
                                            />
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p>У вас поки немає авто на продаж.</p>
                        )}
                    </div>
                );
            case "favorites":
                return <div className="tab-content">Тут будуть ваші обрані авто.</div>;
            case "editProfile":
                return (
                    <div className="tab-content">
                        <h3>Редагування профілю</h3>
                        <form onSubmit={handleSaveProfile} className="profile-form">
                            <div className="input-group">
                                <label>Ім'я</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={user.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="input-group">
                                <label>Прізвище</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={user.lastName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="input-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={user.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="input-group">
                                <label>Телефон</label>
                                <input
                                    type="text"
                                    name="phone"
                                    value={user.phone}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="input-group">
                                <label>Місто</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={user.city}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="input-group">
                                <label>Завантажити зображення профілю</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                />
                            </div>
                            <button type="submit" className="save-button">
                                Зберегти
                            </button>
                        </form>
                    </div>
                );
            case "archivedCars":
                return <div className="tab-content">Тут буде архів проданих авто.</div>;
            default:
                return <div className="tab-content">Виберіть вкладку для перегляду.</div>;
        }
    };

    return (
        <div
            className="profile-container"
            style={{
                backgroundImage: `url(${background})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "100vh",
            }}
        >
            <header className="header">
                <div className="logo-container" onClick={() => navigate("/")}>
                    <img src={logo} alt="CarSale Logo" className="logo" />
                    <h1 className="site-title">CarSale</h1>
                </div>
            </header>
            <div className="profile-body">
                <div className="profile-sidebar">
                    <div className="profile-header">
                        <div className="profile-photo">
                            <img
                                src={user.profileImage ? `http://localhost:5000/${user.profileImage}` : "/placeholder-image.png"}
                                alt="User Profile"
                            />
                        </div>
                        <h3>{user.name} {user.lastName}</h3>
                        <p>{user.city}</p>
                    </div>
                    <ul className="profile-menu">
                        <li
                            className={activeTab === "myCars" ? "active" : ""}
                            onClick={() => setActiveTab("myCars")}
                        >
                            🚗 Мої авто
                        </li>
                        <li
                            className={activeTab === "favorites" ? "active" : ""}
                            onClick={() => setActiveTab("favorites")}
                        >
                            ⭐ Обрані авто
                        </li>
                        <li
                            className={activeTab === "editProfile" ? "active" : ""}
                            onClick={() => setActiveTab("editProfile")}
                        >
                            🛠️ Редагувати профіль
                        </li>
                        <li
                            className={activeTab === "archivedCars" ? "active" : ""}
                            onClick={() => setActiveTab("archivedCars")}
                        >
                            📁 Архів авто
                        </li>
                        <li className="logout" onClick={handleLogout}>
                            🔓 Вийти
                        </li>
                    </ul>
                </div>
                <div className="profile-content">
                    <h2 className="content-title">Особистий кабінет</h2>
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default Profile;
