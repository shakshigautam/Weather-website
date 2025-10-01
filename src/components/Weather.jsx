
// import React, { useEffect, useRef, useState } from 'react';
// import { WiDaySunny, WiCloud, WiRain, WiSnow, WiSprinkle, WiStrongWind, WiHumidity } from 'react-icons/wi';
// import { FaSearch } from 'react-icons/fa';
// import bgImage from '../assets/background.png'; // make sure this exists

// const Weather = () => {
//   const [weatherData, setWeatherData] = useState(null);
//   const inputRef = useRef();

//   const allIcons = {
//     '01d': <WiDaySunny size={90} />,
//     '01n': <WiDaySunny size={90} />,
//     '02d': <WiCloud size={90} />,
//     '02n': <WiCloud size={90} />,
//     '03d': <WiCloud size={90} />,
//     '03n': <WiCloud size={90} />,
//     '04d': <WiCloud size={90} />,
//     '04n': <WiCloud size={90} />,
//     '09d': <WiSprinkle size={90} />,
//     '09n': <WiSprinkle size={90} />,
//     '10d': <WiRain size={90} />,
//     '10n': <WiRain size={90} />,
//     '11d': <WiRain size={90} />,
//     '11n': <WiRain size={90} />,
//     '13d': <WiSnow size={90} />,
//     '13n': <WiSnow size={90} />,
//     '50d': <WiCloud size={90} />,
//     '50n': <WiCloud size={90} />
//   };

//   const search = async (city) => {
//     if (!city) {
//       alert('Enter City Name');
//       return;
//     }
//     try {
//       const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
//       const response = await fetch(url);
//       const data = await response.json();

//       if (data.cod !== 200) {
//         alert('City not found');
//         return;
//       }

//       const icon = allIcons[data.weather[0].icon] || <WiDaySunny size={90} />;

//       setWeatherData({
//         humidity: data.main.humidity,
//         windSpeed: data.wind.speed,
//         temperature: Math.floor(data.main.temp),
//         location: data.name,
//         icon: icon
//       });
//     } catch (error) {
//       console.error(error);
//       alert('Error fetching weather');
//     }
//   };

//   useEffect(() => {
//     search('London');
//   }, []);

//   const handleKeyDown = (e) => {
//     if (e.key === 'Enter') {
//       search(inputRef.current.value);
//     }
//   };

//   return (
//     <div
//       className="min-h-screen flex items-center justify-center bg-cover bg-center"
//       style={{ backgroundImage: `url(${bgImage})` }}
//     >
//       {/* Weather Card */}
//       <div className="w-80 bg-black/60 backdrop-blur-md text-white rounded-2xl p-8 flex flex-col items-center shadow-2xl space-y-6">

//         {/* Search Section */}
//         <div className="flex w-full space-x-2">
//           {/* Search Input */}
//           <input
//             ref={inputRef}
//             type="text"
//             placeholder="Search city"
//             onKeyDown={handleKeyDown}
//             className="flex-1 rounded-full px-4 py-2 text-gray-800 outline-none bg-white"
//           />
//           {/* Search Button */}
//           <button
//             onClick={() => search(inputRef.current.value)}
//             className="bg-white rounded-full p-2 flex items-center justify-center shadow-md hover:scale-105 transition-transform"
//           >
//             <FaSearch size={20} className="text-gray-800" />
//           </button>
//         </div>

//         {/* Weather Icon */}
//         <div className="mt-4">{weatherData?.icon || <WiDaySunny size={90} />}</div>

//         {/* Temperature */}
//         <p className="text-5xl font-bold text-center">{weatherData?.temperature ?? '--'}°C</p>

//         {/* City Name */}
//         <p className="text-2xl text-center -mt-2">{weatherData?.location ?? 'Loading...'}</p>

//         {/* Bottom Info */}
//         <div className="flex justify-around w-full text-sm">
//           {/* Humidity */}
//           <div className="flex items-center space-x-2">
//             <WiHumidity size={32} />
//             <div className="flex flex-col">
//               <span className="text-lg">{weatherData?.humidity ?? '--'}%</span>
//               <span className="text-xs text-gray-300">Humidity</span>
//             </div>
//           </div>

//           {/* Wind Speed */}
//           <div className="flex items-center space-x-2">
//             <WiStrongWind size={32} />
//             <div className="flex flex-col">
//               <span className="text-lg">{weatherData?.windSpeed ?? '--'} km/h</span>
//               <span className="text-xs text-gray-300">Wind Speed</span>
//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Weather;

import React, { useEffect, useRef, useState } from 'react';
import { WiDaySunny, WiCloud, WiRain, WiSnow, WiSprinkle, WiStrongWind, WiHumidity } from 'react-icons/wi';
import { FaSearch } from 'react-icons/fa';
import bgImage from '../assets/background.png'; // make sure this exists

const Weather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const inputRef = useRef();

  const allIcons = {
    '01d': <WiDaySunny size={90} />,
    '01n': <WiDaySunny size={90} />,
    '02d': <WiCloud size={90} />,
    '02n': <WiCloud size={90} />,
    '03d': <WiCloud size={90} />,
    '03n': <WiCloud size={90} />,
    '04d': <WiCloud size={90} />,
    '04n': <WiCloud size={90} />,
    '09d': <WiSprinkle size={90} />,
    '09n': <WiSprinkle size={90} />,
    '10d': <WiRain size={90} />,
    '10n': <WiRain size={90} />,
    '11d': <WiRain size={90} />,
    '11n': <WiRain size={90} />,
    '13d': <WiSnow size={90} />,
    '13n': <WiSnow size={90} />,
    '50d': <WiCloud size={90} />,
    '50n': <WiCloud size={90} />
  };

  const search = async (city) => {
    if (!city) {
      alert('Enter City Name');
      return;
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod !== 200) {
        alert('City not found');
        return;
      }

      const icon = allIcons[data.weather[0].icon] || <WiDaySunny size={90} />;

      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon
      });
    } catch (error) {
      console.error(error);
      alert('Error fetching weather');
    }
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod !== 200) {
        alert('Location not found');
        return;
      }

      const icon = allIcons[data.weather[0].icon] || <WiDaySunny size={90} />;

      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon
      });
    } catch (error) {
      console.error(error);
      alert('Error fetching weather');
    }
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetchWeatherByCoords(latitude, longitude);
        },
        (error) => {
          console.error(error);
          search('London'); // fallback city
        }
      );
    } else {
      search('London'); // fallback if geolocation not supported
    }
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      search(inputRef.current.value);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Weather Card */}
      <div className="w-80 bg-black/60 backdrop-blur-md text-white rounded-2xl p-8 flex flex-col items-center shadow-2xl space-y-6">

        {/* Search Section */}
        <div className="flex w-full space-x-2">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search city"
            onKeyDown={handleKeyDown}
            className="flex-1 rounded-full px-4 py-2 text-gray-800 outline-none bg-white"
          />
          <button
            onClick={() => search(inputRef.current.value)}
            className="bg-white rounded-full p-2 flex items-center justify-center shadow-md hover:scale-105 transition-transform"
          >
            <FaSearch size={20} className="text-gray-800" />
          </button>
        </div>

        {/* Weather Icon */}
        <div className="mt-4">{weatherData?.icon || <WiDaySunny size={90} />}</div>

        {/* Temperature */}
        <p className="text-5xl font-bold text-center">{weatherData?.temperature ?? '--'}°C</p>

        {/* City Name */}
        <p className="text-2xl text-center -mt-2">{weatherData?.location ?? 'Loading...'}</p>

        {/* Bottom Info */}
        <div className="flex justify-around w-full text-sm">
          <div className="flex items-center space-x-2">
            <WiHumidity size={32} />
            <div className="flex flex-col">
              <span className="text-lg">{weatherData?.humidity ?? '--'}%</span>
              <span className="text-xs text-gray-300">Humidity</span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <WiStrongWind size={32} />
            <div className="flex flex-col">
              <span className="text-lg">{weatherData?.windSpeed ?? '--'} km/h</span>
              <span className="text-xs text-gray-300">Wind Speed</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Weather;
