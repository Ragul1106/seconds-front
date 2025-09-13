import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

export const submitContactForm = (data) => {
  return api.post("contact-form/", data);
};

export const getSellBikeData = () => {
  return api.get("sellbike/");
};

export const fetchFooter = async () => {
  const response = await api.get("/footer/");
  return response.data;
};

export const fetchAbout = async () => {
  const response = await api.get("/about/");
  return response.data;
};

export const getLoginContent = () => api.get("login-content/");

export const signupUser = (data) => api.post("signup/", data);

export const loginUser = (data) => api.post("login/", data);

export default api;
