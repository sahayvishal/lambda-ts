import { handler } from "./handler";

describe("Auth Lambda", () => {
  it("should return success for valid input", async () => {
    const res = await handler({
      email: "test@mail.com",
      password: "password123"
    });

    expect(res.success).toBe(true);
    expect(res.token).toBeDefined();
  });

  it("should return error for invalid input", async () => {
    const res = await handler({
      email: "invalid",
      password: "123"
    });

    expect(res.success).toBe(false);
    expect(res.error).toBeDefined();
  });
});
