import axios from "axios";

export const axiosInstance = axios.create({
  baseURL:
    import.meta.env.MODE === "development"
      ? "http://localhost:5001/api" // local dev
      : "https://chatapp-backend-cnhd.onrender.com/api", // production (Render)
  withCredentials: true,
});
