export interface WeatherRequest {
  city: string;
}

export interface WeatherSuccessResponse {
  city: string;
  temp: number;
  conditions: string;
}

export interface WeatherErrorResponse {
  error: "API_ERROR" | "VALIDATION_ERROR";
  message: string;
}
