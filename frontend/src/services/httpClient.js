import { env } from "../config/env";
import { ApiError } from "./apiError";

export async function apiFetch(endpoint, { method = "GET", body, token } = {}) {
  const headers = {
    "Content-Type": "application/json",
  };

  // Si pasamos token, lo añadimos al encabezado Authorization
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const config = {
    method,
    headers,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  let response;

  try {
    response = await fetch(`${env.apiUrl}${endpoint}`, config);
  } catch (error) {
    throw new ApiError("No se pudo conectar con el servidor.", {
      code: "NETWORK_ERROR",
      details: error,
    });
  }

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : null;

  if (!response.ok) {
    throw new ApiError(data?.message || "Error en la petición.", {
      status: response.status,
      code: data?.code,
      details: data?.errors,
    });
  }

  return data;
}
