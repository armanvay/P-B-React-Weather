import React from "react";

const Show = ({ weatherData }) => {
    // console.log(weatherData)
  return (
    <div
      key={weatherData.id}
      className=" shadow-md rounded-xl p-6 bg-blue-200 m-4 hover:scale-105 transition-transform duration-300"
    >
      <h2 className="text-xl text-black font-bold mb-2">
        {weatherData.city} {weatherData.icon}
      </h2>
      <p className="text-gray-700 mb-1">Temperature: {weatherData.temp}°C</p>
      <p className="text-gray-700 mb-1">Condition: {weatherData.condition}</p>
      <p className="text-gray-700">Humidity: {weatherData.humidity}%</p>
    </div>
  );
  
};

export default Show;
