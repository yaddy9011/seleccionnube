// src/pages/HomePage.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const nav = useNavigate();
  const [hello, setHello] = useState('Cargando…');

  // Lee el usuario guardado por el login
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem('user') || sessionStorage.getItem('user') || '{}');
    } catch {
      return {};
    }
  })();

  // Si no hay usuario, manda al login
  useEffect(() => {
    if (!user?.usuario) {
      nav('/', { replace: true }); // ajusta a tu ruta de login
    }
  }, [nav]); // intencionalmente no metemos "user" para no re-evaluar


  const logout = () => {
    localStorage.removeItem('user');
    sessionStorage.removeItem('user');
    nav('/', { replace: true }); // vuelve al login
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <header style={styles.header}>
          <h1 style={styles.title}>SeleccionNube</h1>
          <button onClick={logout} style={styles.logout}>Cerrar sesión</button>
        </header>

        <section style={{ marginTop: 8 }}>
          <h2 style={{ margin: '8px 0 4px' }}>
            👋 Hola{user?.nombre ? `, ${user.nombre}` : ''}!
          </h2>
          {user?.email && (
            <p style={{ color: '#555', marginTop: 0 }}>{user.email}</p>
          )}

          {hello && (
            <div style={styles.banner}>
              {hello}
            </div>
          )}

          <div style={styles.grid}>
            <div style={styles.tile}>
              <h3 style={styles.tileTitle}>Usuarios</h3>
              <p style={styles.tileText}>Gestiona tus usuarios desde el backend.</p>
            </div>
            <div style={styles.tile}>
              <h3 style={styles.tileTitle}>Proveedores DBaaS</h3>
              <p style={styles.tileText}>Próximamente recomendaciones adaptativas.</p>
            </div>
            <div style={styles.tile}>
              <h3 style={styles.tileTitle}>Riesgos & Controles</h3>
              <p style={styles.tileText}>Checklist de seguridad para migración.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg,#eef2ff,#f8fafc)',
    display: 'grid',
    placeItems: 'center',
    padding: 16,
  },
  card: {
    width: 'min(100%, 960px)',
    background: '#fff',
    borderRadius: 16,
    padding: 20,
    boxShadow: '0 10px 30px rgba(0,0,0,.08)',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  title: { margin: 0, fontSize: 22 },
  logout: {
    border: '1px solid #e5e7eb',
    background: '#f9fafb',
    padding: '8px 12px',
    borderRadius: 10,
    cursor: 'pointer',
  },
  banner: {
    marginTop: 12,
    padding: 12,
    borderRadius: 12,
    background: '#f1f5f9',
    border: '1px solid #e2e8f0',
    color: '#334155',
    fontSize: 14,
  },
  grid: {
    marginTop: 16,
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: 12,
  },
  tile: {
    border: '1px solid #e5e7eb',
    borderRadius: 12,
    padding: 16,
    background: '#fff',
  },
  tileTitle: { margin: '0 0 6px', fontSize: 16 },
  tileText: { margin: 0, color: '#555' },
};
