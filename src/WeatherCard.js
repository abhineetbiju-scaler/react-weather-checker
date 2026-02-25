import React from 'react';

function WeatherCard({ city, temp, condition, icon, unit }) {
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    return (
        <div className="weather-card">
            <h2>{city}</h2>
            <img src={iconUrl} alt={condition} />
            <p className="temp">
                {temp}°{unit}
            </p>
            <p className="condition">{condition}</p>
        </div>
    );
}

export default WeatherCard;
