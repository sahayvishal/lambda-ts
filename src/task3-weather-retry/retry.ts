import axios, { AxiosResponse } from "axios";

const delay = (ms: number) =>
  new Promise(resolve => setTimeout(resolve, ms));

export async function fetchWithRetry(
  url: string,
  retries = 2
): Promise<AxiosResponse> {
  let attempt = 0;

  while (attempt <= retries) {
    try {
      return await axios.get(url);
    } catch (err) {
      console.error(`API call failed (attempt ${attempt + 1})`, err);

      if (attempt === retries) {
        throw err; // 🔑 guarantees function never returns undefined
      }

      const backoff = 1000 * Math.pow(2, attempt);
      await delay(backoff);
      attempt++;
    }
  }

  // 🔒 TypeScript safety (never reached, but required)
  throw new Error("Unexpected retry failure");
}
