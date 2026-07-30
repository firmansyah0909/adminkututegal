const USERNAME = "admin";
const PASSWORD = "12345";

export const login = (username: string, password: string) => {
  if (username === USERNAME && password === PASSWORD) {
    localStorage.setItem("login", "true");
    return true;
  }
  return false;
};

export const logout = () => {
  localStorage.removeItem("login");
};

export const isLogin = () => {
  return localStorage.getItem("login") === "true";
};