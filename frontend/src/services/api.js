const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

export async function apiRequest(endpoint, options = {}) {
  const { token, ...config } = options;

  const headers = {
    ...(config.body ? { "Content-Type": "application/json" } : {}),
    ...config.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;

  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...config,
      headers,
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "No pudimos conectar con el servidor. Verificá tu conexión e intentá nuevamente.",
        { cause: error }
      );
    }

    throw error;
  }

  const data =
    response.status === 204
      ? null
      : await response.json();

  if (!response.ok) {
    const error = new Error(
      (data && data.message) || `Error HTTP ${response.status}`
    );

    error.status = response.status;

    throw error;
  }

  return data;
}
