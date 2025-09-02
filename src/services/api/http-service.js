import axios from "axios";
import Cookies from "js-cookie";

const instance = axios.create({
  baseURL: `${import.meta.env.VITE_APP_API_BASE_URL}`,
  timeout: 30000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// Add a request interceptor
instance.interceptors.request.use(function (config) {
  // Get the access token from cookies (matches your auth hook)
  const accessToken = Cookies.get("accessToken");

  return {
    ...config,
    headers: {
      ...config.headers,
      authorization: accessToken ? `Bearer ${accessToken}` : null,
    },
  };
});

// Add a response interceptor for handling token refresh
instance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshToken = Cookies.get("refreshToken");
      if (refreshToken) {
        try {
          const response = await axios.post(
            `${import.meta.env.VITE_APP_API_BASE_URL}/auth/refresh-tokens`,
            { refreshToken },
          );

          const { accessToken: newAccessToken, refreshToken: newRefreshToken } =
            response.data.data;

          // Update cookies
          Cookies.set("accessToken", newAccessToken, { expires: 7 });
          if (newRefreshToken) {
            Cookies.set("refreshToken", newRefreshToken, { expires: 30 });
          }

          // Retry the original request with new token
          originalRequest.headers.authorization = `Bearer ${newAccessToken}`;
          return instance(originalRequest);
        } catch (refreshError) {
          // Refresh failed, clear tokens and redirect to login
          Cookies.remove("accessToken");
          Cookies.remove("refreshToken");
          window.location.href = "/auth/sign-in";
          return Promise.reject(refreshError);
        }
      }
    }

    return Promise.reject(error);
  },
);

const responseBody = (response) => response.data;

const requests = {
  get: (url, config = {}) => instance.get(url, config).then(responseBody),

  post: (url, body = {}, config = {}) =>
    instance.post(url, body, config).then(responseBody),

  put: (url, body = {}, config = {}) =>
    instance.put(url, body, config).then(responseBody),

  patch: (url, body = {}, config = {}) =>
    instance.patch(url, body, config).then(responseBody),

  delete: (url, config = {}) => instance.delete(url, config).then(responseBody),
};

export default requests;
