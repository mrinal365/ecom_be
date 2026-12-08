const MESSAGES = Object.freeze({
  GENERAL: Object.freeze({
    SUCCESS: 'Success',
    ERROR: 'Error',
    API_RUNNING: 'ecom_be API is running',
    HEALTHY: 'Service is healthy',
    INTERNAL_ERROR: 'Internal Server Error',
    INVALID_JSON: 'Invalid JSON payload',
    INVALID_INPUT: 'Invalid input syntax',
    ROUTE_NOT_FOUND: (method, url) => `Route not found: ${method} ${url}`,
    CORS_NOT_ALLOWED: (origin) => `CORS policy: origin ${origin} is not allowed`,
  }),

  DB: Object.freeze({
    DUPLICATE_RESOURCE: 'Resource already exists',
    FOREIGN_KEY_VIOLATION: 'Referenced resource does not exist',
    MISSING_REQUIRED_FIELD: 'Missing required field',
  }),
});

export default MESSAGES;
