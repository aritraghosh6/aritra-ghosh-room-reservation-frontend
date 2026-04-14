/**
 * Use relative `/api` so the Angular dev proxy (and production reverse proxy) keep cookies same-origin.
 * Do not call the backend port directly from the browser — CSRF + cookies require same origin.
 */
export const API_BASE_URL = '/api';
