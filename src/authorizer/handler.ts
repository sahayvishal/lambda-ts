export const handler = async (event: any) => {
  const authHeader = event.authorizationToken || "";

  if (authHeader === "Bearer validToken123") {
    return { isAuthorized: true };
  }

  return { isAuthorized: false };
};
