import { LoginRequest, LoginResponse } from "./types";

export const handler = async (
  event: LoginRequest
): Promise<LoginResponse> => {

  const { email, password } = event;

  if (!email.includes("@") || password.length < 8) {
    return {
      success: false,
      error: "Invalid email or password"
    };
  }

  return {
    success: true,
    token: "mockToken123"
  };
};
