// src/api.js
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

export async function login(usuario, password) {
  const res = await fetch(`${API_URL}/users/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario, password })
  });

  if (!res.ok) {
    // intenta leer mensaje del backend; si no, usa uno genérico
    let msg = 'Error de inicio de sesión';
    try {
      const data = await res.json();
      msg = data?.message || msg;
    } catch { /* ignore parse error */ }
    throw new Error(msg);
  }

  // Ej: { token, user }
  return res.json();
}
