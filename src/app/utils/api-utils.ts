import axios from "axios";
import Swal from "sweetalert2";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    // Add any custom logic before the request is sent
    Swal.fire({
      title: "Loading...",
      text: "Please wait while we process your request.",
      allowOutsideClick: false,
    });
    return config;
  },
  (error) => {
    // Handle any errors that occur during the request
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    // Handle the response data
    Swal.close();
    return response;
  },
  (error) => {
    // Handle any errors that occur during the response
    return Promise.reject(error);
  }
);

export default axiosInstance;
