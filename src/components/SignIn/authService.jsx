import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8282/api/auth",
  withCredentials: true // IMPORTANT for JWT cookies
});

export const loginUser = (data) => API.post("/signin", data);

export const registerUser = (data) => API.post("/signup", data);

export const getCurrentUser = () => API.get("/username");

export const logoutUser = (data) => API.post("/signout", data);

export default API;