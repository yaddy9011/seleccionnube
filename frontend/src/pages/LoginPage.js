// src/pages/LoginPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api';
import { FiEye, FiEyeOff } from 'react-icons/fi';


export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      setError('Escribe un correo válido.');
      return false;
    }
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // if (!validate()) return;
    setLoading(true);
    try {
      const data = await login(email, password);
      console.log(data);
      const storage = remember ? localStorage : sessionStorage;
      if (data?.user) storage.setItem('user', JSON.stringify(data.user));
      navigate('/home');



      // if (data?.token) storage.setItem('token', data.token);

      // nav('/'); // envía al home (ajústalo a donde quieras)
    } catch (err) {
      setError(err.message || 'No fue posible iniciar sesión.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h1 style={{ margin: 0, fontSize: 22 }}>SeleccionNube</h1>
        <p style={{ marginTop: 6, color: '#666' }}>Inicia sesión</p>

        {error && <div style={styles.error}>{error}</div>}

        <label style={styles.label}>Correo</label>
        <input
          style={styles.input}
          type="text"
          placeholder="tuusuario"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="user"
        />

        <label style={styles.label}>Contraseña</label>

        <div style={{ position: 'relative' }}>
          <input
            style={{ ...styles.inputPass, paddingRight: 40 }}
            type={show ? 'text' : 'password'}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
          <button
            type="button"
            onClick={() => setShow(s => !s)}
            style={styles.iconBtn}
          >
            {show ? <FiEyeOff size={20} /> : <FiEye size={20} />}
          </button>
        </div>

        <div style={styles.row}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input
              type="checkbox"
              checked={remember}
              onChange={() => setRemember(v => !v)}
            />
            Recordarme
          </label>
          <a href="#recuperar" style={{ fontSize: 13 }}>¿Olvidaste tu contraseña?</a>
        </div>

        <button disabled={loading} style={styles.button}>
          {loading ? 'Ingresando…' : 'Entrar'}
        </button>

        {/* <p style={{ fontSize: 12, color: '#888', marginTop: 14 }}>
          * El backend debe exponer <code>/auth/login</code> y regresar <code>{'{ token, user }'}</code>.
        </p> */}

      </form>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: '100vh',
    display: 'grid',
    placeItems: 'center',
    background: 'linear-gradient(135deg,#eef2ff,#f8fafc)'
  },
  card: {
    width: 360,
    maxWidth: '90vw',
    background: '#fff',
    borderRadius: 16,
    padding: 24,
    boxShadow: '0 10px 30px rgba(0,0,0,.08)'
  },
  label: { fontSize: 13, color: '#333', marginTop: 12, marginBottom: 6 },
  input: {
    width: '93%',
    padding: '10px 12px',
    borderRadius: 10,
    border: '1px solid #d1d5db',
    outline: 'none'
  },
  inputPass: {
    width: '85%',
    padding: '10px 12px',
    borderRadius: 10,
    border: '1px solid #d1d5db',
    outline: 'none'
  },
  showBtn: {
    position: 'absolute',
    right: 8,
    top: 6,
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    padding: '6px 8px',
    fontSize: 12,
    color: '#2563eb'
  },
  row: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  button: {
    marginTop: 16,
    width: '100%',
    padding: '10px 14px',
    borderRadius: 12,
    border: 'none',
    cursor: 'pointer',
    color: 'white',
    background: 'linear-gradient(135deg,#2563eb,#22c55e)',
    fontWeight: 600
  },
  error: {
    background: '#fee2e2',
    color: '#b91c1c',
    border: '1px solid #fecaca',
    borderRadius: 10,
    padding: 10,
    fontSize: 13,
    marginBottom: 8
  },
  iconBtn: {
    position: 'absolute',
    right: 10,
    top: '50%',
    transform: 'translateY(-50%)',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    padding: 0,
    color: '#2563eb'
  }

};
