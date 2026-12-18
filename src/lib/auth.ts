import axios from "axios";

export type User = { id: string; username: string };

export const getToken = () => localStorage.getItem("token");
export const getUser = (): User | null => {
  const u = localStorage.getItem("user");
  return u ? JSON.parse(u) : null;
};
export const saveAuth = (token: string, user: User) => {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
};
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "/login";
};

// Токен уходит с каждым запросом
axios.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Токена нет или он истёк: на страницу логина
axios.interceptors.response.use(undefined, (e) => {
  if (axios.isAxiosError(e) && e.response?.status === 401 && !e.config?.url?.includes("/api/auth")) logout();
  return Promise.reject(e);
});
