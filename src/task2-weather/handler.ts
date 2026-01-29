import axios from "axios";
import { cache } from "./cache";

export const handler = async (event: { city: string }) => {
  const { city } = event;

  if (cache.has(city)) {
    return cache.get(city);
  }

  const res = await axios.get(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=mock_key`
  );

  const data = {
    city,
    temp: Math.round(res.data.main.temp - 273.15),
    conditions: res.data.weather[0].main
  };

  cache.set(city, data);
  setTimeout(() => cache.delete(city), 60_000);

  return data;
};
