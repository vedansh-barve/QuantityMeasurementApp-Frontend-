// /**
//  * api/client.js
//  * Central HTTP client for the Quantity Measurement backend.
//  */

// // FIX: export API_BASE so LoginPage can use it for OAuth2 button hrefs.
// // Set REACT_APP_API_URL in your .env file for non-local environments:
// //   REACT_APP_API_URL=https://your-backend.example.com
// export const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080';

// const BASE_URL = `${API_BASE}/api/v1`;

// function getToken() {
//   return localStorage.getItem('qm_token');
// }

// function setToken(t) {
//   if (t) localStorage.setItem('qm_token', t);
//   else localStorage.removeItem('qm_token');
// }

// function clearToken() {
//   setToken(null);
// }

// function _headers(auth = false, includeContentType = true) {
//   const h = {};
//   if (includeContentType) h['Content-Type'] = 'application/json';
//   if (auth) {
//     const token = getToken();
//     if (token) h['Authorization'] = `Bearer ${token}`;
//   }
//   return h;
// }

// async function _handle(res) {
//   if (!res.ok) {
//     let msg = `Request failed (${res.status})`;
//     try {
//       const body = await res.json();
//       msg = body.message || body.error || msg;
//     } catch (_) {
//       msg = res.statusText || msg;
//     }
//     throw new Error(msg);
//   }
//   const text = await res.text();
//   return text ? JSON.parse(text) : {};
// }

// async function _get(path, auth = true) {
//   const res = await fetch(`${BASE_URL}${path}`, { headers: _headers(auth, false) });
//   return _handle(res);
// }

// async function _post(path, body, auth = false) {
//   const res = await fetch(`${BASE_URL}${path}`, {
//     method: 'POST',
//     headers: _headers(auth),
//     body: JSON.stringify(body),
//   });
//   return _handle(res);
// }

// async function _put(path, body = null, auth = false, params = null) {
//   let url = `${BASE_URL}${path}`;
//   if (params) url += '?' + new URLSearchParams(params).toString();
//   const res = await fetch(url, {
//     method: 'PUT',
//     headers: _headers(auth),
//     body: body != null ? JSON.stringify(body) : undefined,
//   });
//   return _handle(res);
// }

// // ── AUTH ─────────────────────────────────────────────────────

// export async function register(name, email, password) {
//   const data = await _post('/auth/register', { name, email, password });
//   if (data?.accessToken) setToken(data.accessToken);
//   return data;
// }

// export async function login(email, password) {
//   const data = await _post('/auth/login', { email, password });
//   if (data?.accessToken) setToken(data.accessToken);
//   return data;
// }

// export async function getProfile() {
//   return _get('/auth/me', true);
// }

// export async function forgotPassword(email, newPassword) {
//   return _put(`/auth/forgotPassword/${encodeURIComponent(email)}`, { password: newPassword }, false);
// }

// export async function resetPassword(email, currentPassword, newPassword) {
//   return _put(`/auth/resetPassword/${encodeURIComponent(email)}`, null, true, {
//     currentPassword,
//     newPassword,
//   });
// }

// // ── QUANTITY OPERATIONS ──────────────────────────────────────

// export async function measure(operation, dto) {
//   return _post(`/quantities/${operation}`, dto, true);
// }

// // ── HISTORY ──────────────────────────────────────────────────

// export async function historyByOperation(operation) {
//   return _get(`/quantities/history/operation/${operation}`, true);
// }

// export async function historyByType(measurementType) {
//   return _get(`/quantities/history/type/${measurementType}`, true);
// }

// export async function operationCount(operation) {
//   return _get(`/quantities/count/${operation}`, true);
// }

// export { getToken, setToken, clearToken };
