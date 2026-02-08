// src/utils/auth.js

export const getAccessToken = () => {
  return localStorage.getItem("access_token");
};

export const saveTokens = (data) => {
  // BUG FIX: yahan pehle sirf string expect ho rahi thi
  // Ab JWT response object se access & refresh dono sahi save honge
  if (data?.access) {
    localStorage.setItem("access_token", data.access);
  }
  if (data?.refresh) {
    localStorage.setItem("refresh_token", data.refresh);
  }
};

export const clearTokens = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
};

export const authFetch = async (url, options = {}) => {
  const token = getAccessToken();

  return fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });
};
