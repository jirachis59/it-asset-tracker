
export const API_BASE_URL = "http://localhost:8083";

// Get a CSRF token from the backend before sending requests
// that change data.
async function getCsrfToken() {
  const response = await fetch(`${API_BASE_URL}/api/auth/csrf`, {
    method: "GET",
    credentials: "include",
    headers: {
      Accept: "application/json",
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok || !data?.token) {
    throw new Error("Unable to obtain CSRF token. Please try again.");
  }

  return data.token;
}

export async function apiRequest(path, options = {}) {
  const method = (options.method || "GET").toUpperCase();

  const headers = {
    Accept: "application/json",
    ...options.headers,
  };

  // Add JSON content type when sending a request body.
  if (options.body && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  // GET, HEAD, and OPTIONS do not require a CSRF header.
  const safeMethods = ["GET", "HEAD", "OPTIONS"];

  if (!safeMethods.includes(method)) {
    const csrfToken = await getCsrfToken();
    headers["X-XSRF-TOKEN"] = csrfToken;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    method,
    headers,
    credentials: "include",
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error(
        "401 Unauthorized: Please log in again."
      );
    }

    if (response.status === 403) {
      throw new Error(
        "403 Forbidden: Your account does not have permission, or the CSRF token is invalid."
      );
    }

    throw new Error(
      data?.message ||
        data?.error ||
        `Request failed: ${response.status}`
    );
  }

  return data;
}
