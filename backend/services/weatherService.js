import fetch from 'node-fetch';

export const getWeather = async (lat, lon) => {
  try {
    const apiKey = process.env.WEATHER_API_KEY;
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
    );
    const data = await response.json();

    console.log('Weather API raw response:', data); // 🔹 debug line

    if (!data.main) {
      throw new Error('Weather data not found');
    }

    return {
      temp: data.main.temp,
      description: data.weather[0].description,
      icon: data.weather[0].icon
    };
  } catch (err) {
    console.error('Weather API error:', err.message);
    return null;
  }
};
