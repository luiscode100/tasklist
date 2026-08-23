export class ApiError extends Error {
  constructor(message, { status, code, details } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function getErrorMessage(error, fallback = 'Ha ocurrido un error.') {
  return error instanceof Error && error.message ? error.message : fallback;
}