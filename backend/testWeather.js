import dotenv from 'dotenv';
dotenv.config(); // load .env

import { getWeather } from './services/weatherService.js';

(async () => {
  const weather = await getWeather(7.2906, 80.6337); // Colombo coords
  console.log(weather);
})();
