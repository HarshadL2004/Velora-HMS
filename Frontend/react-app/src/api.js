const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const getCookie = (name) => {
  const cookie = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${name}=`));

  return cookie ? decodeURIComponent(cookie.slice(name.length + 1)) : "";
};

export const apiRequest = async (path, options = {}) => {
  const {
    method = "GET",
    headers: initialHeaders = {},
    body,
    ...fetchOptions
  } = options;
  const headers = new Headers(initialHeaders);

  if (body != null && !(body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (!["GET", "HEAD", "OPTIONS"].includes(method.toUpperCase())) {
    const csrfToken = getCookie("csrftoken");
    if (csrfToken) {
      headers.set("X-CSRFToken", csrfToken);
    }
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...fetchOptions,
    method,
    headers,
    body,
    credentials: "include",
  });
  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : response.status === 204
      ? null
      : await response.text();

  if (!response.ok) {
    const details =
      data && typeof data === "object"
        ? data.detail || Object.values(data).flat().join(" ")
        : data;
    const error = new Error(
      details || `Request failed with status ${response.status}`
    );
    error.status = response.status;
    throw error;
  }

  return data;
};
