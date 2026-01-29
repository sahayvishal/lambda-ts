import { fetchWithRetry } from "./retry";
import {
  WeatherRequest,
  WeatherSuccessResponse,
  WeatherErrorResponse
} from "./types";

export const handler = async (
  event: WeatherRequest
): Promise<WeatherSuccessResponse | WeatherErrorResponse> => {

  const { city } = event;

  // ✅ Validation
  if (!city || city.trim().length === 0) {
    return {
      error: "VALIDATION_ERROR",
      message: "City is required"
    };
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=mock_key`;

  try {
    const response = await fetchWithRetry(url);

    return {
      city,
      temp: Math.round(response.data.main.temp - 273.15),
      conditions: response.data.weather[0].main
    };

  } catch (error) {
    console.error("Final API failure", error);

    return {
      error: "API_ERROR",
      message: "Weather service unavailable"
    };
  }
};
