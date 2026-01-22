import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Home.css";
import About from "../About/About";
import logo from "../../photo/logo.png"; // Імпорт логотипа

const Home = () => {
    const [showAbout, setShowAbout] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [cars, setCars] = useState([]);
    const [searchParams, setSearchParams] = useState({
        manufacturer: "",
        model: "",
        year: "",
        fuel: "",
        mileage: "",
        price: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("authToken");
        setIsLoggedIn(!!token);

        const fetchCars = async () => {
            setLoading(true);
            try {
                const response = await axios.get("http://localhost:5000/api/cars");
                setCars(response.data);
            } catch (err) {
                console.error("Error fetching cars:", err);
                setError("Не вдалося завантажити автомобілі.");
            } finally {
                setLoading(false);
            }
        };

        fetchCars();
    }, []);

    const handleProfileClick = () => {
        navigate("/profile");
    };

    const handleLogout = () => {
        localStorage.removeItem("authToken");
        setIsLoggedIn(false);
        navigate("/");
    };

    const handleLogoClick = () => {
        navigate("/");
    };

    const handleSearchChange = (e) => {
        const { name, value } = e.target;
        setSearchParams((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSearchSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const params = new URLSearchParams(searchParams);
        try {
            const response = await axios.get(`http://localhost:5000/api/cars/search?${params.toString()}`);
            if (response.data.length === 0) {
                setError("Не вдалося знайти автомобілі за вашими параметрами.");
            } else {
                setCars(response.data);
            }
        } catch (err) {
            console.error("Помилка при пошуку авто:", err.response?.data || err.message);
            setError("Сталася помилка під час пошуку.");
        } finally {
            setLoading(false);
        }
    };

    const handleViewCarDetails = (carId) => {
        navigate(`/sale/${carId}`);
    };

    return (
        <div className="home-container">
            <header className="header">
                <div className="logo-container" onClick={handleLogoClick}>
                    <img
                        src={logo}
                        alt="CarSale Logo"
                        className="logo"
                    />
                    <h1 className="site-title">CarSale</h1>
                </div>
                <div className="header-buttons">
                    <button onClick={() => setShowAbout(!showAbout)} className="button">
                        {showAbout ? "Закрити Про нас" : "Про нас"}
                    </button>
                    {isLoggedIn ? (
                        <>
                            <button onClick={handleProfileClick} className="button">
                                Профіль
                            </button>
                            <button onClick={handleLogout} className="button">
                                Вийти
                            </button>
                        </>
                    ) : (
                        <a href="/login" className="button">
                            Вхід/Реєстрація
                        </a>
                    )}
                </div>
            </header>

            {showAbout ? (
                <About />
            ) : (
                <div>
                    <section className="search-section">
                        <h2>Пошук автомобіля за характеристиками</h2>
                        <form onSubmit={handleSearchSubmit} className="search-form">
                            <div className="search-field">
                                <label>Виробник</label>
                                <select
                                    name="manufacturer"
                                    value={searchParams.manufacturer}
                                    onChange={handleSearchChange}
                                >
                                    <option value="">Виберіть виробника</option>
                                    <option value="BMW">BMW</option>
                                    <option value="Audi">Audi</option>
                                    <option value="Mercedes">Mercedes</option>
                                    <option value="Toyota">Toyota</option>
                                    <option value="Honda">Honda</option>
                                    <option value="Ford">Ford</option>
                                    <option value="Chevrolet">Chevrolet</option>
                                    <option value="Nissan">Nissan</option>
                                    <option value="Volkswagen">Volkswagen</option>
                                    <option value="Hyundai">Hyundai</option>
                                    <option value="Kia">Kia</option>
                                    <option value="Mazda">Mazda</option>
                                    <option value="Subaru">Subaru</option>
                                    <option value="Volvo">Volvo</option>
                                    <option value="Lexus">Lexus</option>
                                    <option value="Jaguar">Jaguar</option>
                                    <option value="Land Rover">Land Rover</option>
                                    <option value="Porsche">Porsche</option>
                                    <option value="Ferrari">Ferrari</option>
                                    <option value="Lamborghini">Lamborghini</option>
                                    <option value="Bentley">Bentley</option>
                                    <option value="Rolls Royce">Rolls Royce</option>
                                    <option value="Mitsubishi">Mitsubishi</option>
                                    <option value="Suzuki">Suzuki</option>
                                    <option value="Peugeot">Peugeot</option>
                                    <option value="Renault">Renault</option>
                                    <option value="Skoda">Skoda</option>
                                    <option value="Fiat">Fiat</option>
                                    <option value="Alfa Romeo">Alfa Romeo</option>
                                    <option value="Tesla">Tesla</option>
                                    <option value="Chrysler">Chrysler</option>
                                    <option value="Dodge">Dodge</option>
                                    <option value="Jeep">Jeep</option>
                                    <option value="Buick">Buick</option>
                                    <option value="Cadillac">Cadillac</option>
                                    <option value="Infiniti">Infiniti</option>
                                    <option value="Lincoln">Lincoln</option>
                                    <option value="Genesis">Genesis</option>
                                    <option value="Acura">Acura</option>
                                </select>
                            </div>
                            <div className="search-field">
                                <label>Модель</label>
                                <input
                                    type="text"
                                    name="model"
                                    value={searchParams.model}
                                    onChange={handleSearchChange}
                                    placeholder="Модель авто"
                                />
                            </div>
                            <div className="search-field">
                                <label>Рік</label>
                                <select
                                    name="year"
                                    value={searchParams.year}
                                    onChange={handleSearchChange}
                                >
                                    <option value="">Виберіть рік</option>
                                    <option value="2024">2024</option>
                                    <option value="2023">2023</option>
                                    <option value="2022">2022</option>
                                    <option value="2021">2021</option>
                                    <option value="2020">2020</option>
                                    <option value="2019">2019</option>
                                    <option value="2018">2018</option>
                                    <option value="2017">2017</option>
                                    <option value="2016">2016</option>
                                    <option value="2015">2015</option>
                                    <option value="2014">2014</option>
                                    <option value="2013">2013</option>
                                    <option value="2012">2012</option>
                                    <option value="2011">2011</option>
                                    <option value="2010">2010</option>
                                    <option value="2009">2009</option>
                                    <option value="2008">2008</option>
                                    <option value="2007">2007</option>
                                    <option value="2006">2006</option>
                                    <option value="2005">2005</option>
                                    <option value="2004">2004</option>
                                    <option value="2003">2003</option>
                                    <option value="2002">2002</option>
                                    <option value="2001">2001</option>
                                    <option value="2000">2000</option>
                                    <option value="1999">1999</option>
                                    <option value="1998">1998</option>
                                    <option value="1997">1997</option>
                                    <option value="1996">1996</option>
                                    <option value="1995">1995</option>
                                    <option value="1994">1994</option>
                                    <option value="1993">1993</option>
                                    <option value="1992">1992</option>
                                    <option value="1991">1991</option>
                                    <option value="1990">1990</option>
                                    <option value="1989">1989</option>
                                    <option value="1988">1988</option>
                                    <option value="1987">1987</option>
                                    <option value="1986">1986</option>
                                    <option value="1985">1985</option>
                                    <option value="1984">1984</option>
                                    <option value="1983">1983</option>
                                    <option value="1982">1982</option>
                                    <option value="1981">1981</option>
                                    <option value="1980">1980</option>
                                    <option value="1979">1979</option>
                                    <option value="1978">1978</option>
                                    <option value="1977">1977</option>
                                    <option value="1976">1976</option>
                                    <option value="1975">1975</option>
                                    <option value="1974">1974</option>
                                    <option value="1973">1973</option>
                                    <option value="1972">1972</option>
                                    <option value="1971">1971</option>
                                    <option value="1970">1970</option>
                                    <option value="1969">1969</option>
                                    <option value="1968">1968</option>
                                    <option value="1967">1967</option>
                                    <option value="1966">1966</option>
                                    <option value="1965">1965</option>
                                    <option value="1964">1964</option>
                                    <option value="1963">1963</option>
                                    <option value="1962">1962</option>
                                    <option value="1961">1961</option>
                                    <option value="1960">1960</option>
                                    <option value="1959">1959</option>
                                    <option value="1958">1958</option>
                                    <option value="1957">1957</option>
                                    <option value="1956">1956</option>
                                    <option value="1955">1955</option>
                                    <option value="1954">1954</option>
                                    <option value="1953">1953</option>
                                    <option value="1952">1952</option>
                                    <option value="1951">1951</option>
                                    <option value="1950">1950</option>
                                </select>
                            </div>
                            <div className="search-field">
                                <label>Тип палива</label>
                                <select
                                    name="fuel"
                                    value={searchParams.fuel}
                                    onChange={handleSearchChange}
                                >
                                    <option value="">Виберіть тип палива</option>
                                    <option value="Бензин">Бензин</option>
                                    <option value="Дизель">Дизель</option>
                                    <option value="Електро">Електро</option>
                                    <option value="Гібрид">Гібрид</option>
                                </select>
                            </div>
                            <div className="search-field">
                                <label>Пробіг до (км)</label>
                                <input
                                    type="number"
                                    name="mileage"
                                    value={searchParams.mileage}
                                    onChange={handleSearchChange}
                                    placeholder="Пробіг до"
                                />
                            </div>
                            <div className="search-field">
                                <label>Ціна до (USD)</label>
                                <input
                                    type="number"
                                    name="price"
                                    value={searchParams.price}
                                    onChange={handleSearchChange}
                                    placeholder="Ціна до"
                                />
                            </div>
                            <div className="search-button">
                                <button type="submit">Пошук</button>
                            </div>
                        </form>
                    </section>

                    <section className="ads-section">
                        <h2>Пропозиції авто</h2>
                        {loading && <p>Завантаження...</p>}
                        {error && <p className="error-message">{error}</p>}
                        <div className="ads-container">
                            {!loading && cars.length > 0 ? (
                                cars.map((car) => (
                                    <div key={car.id} className="ad-card" onClick={() => handleViewCarDetails(car.id)}>
                                        <img
                                            src={car.image || "/placeholder-image.png"}
                                            alt={car.title || "Car"}
                                            className="ad-image"
                                        />
                                        <h3>{car.title || car.model}</h3>
                                        <p>Ціна: ${car.price}</p>
                                    </div>
                                ))
                            ) : (
                                !loading && <p>Немає доступних автомобілів для продажу.</p>
                            )}
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
};

export default Home;
