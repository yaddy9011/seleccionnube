import express from 'express';
import connectDB from '../db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const db = await connectDB();
    const users = await db.collection('users').find().toArray();
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener usuarios' });
  }
});

// POST /api/users/signin
router.post('/signin', async (req, res) => {
  try {
    const { usuario, password } = req.body;
    if (!usuario || !password) {
      return res.status(400).json({ error: 'Email y contraseña son requeridos.' });
    }

    const db = await connectDB();
    const user = await db.collection('users').findOne({ usuario });

    if (!user) {
      return res.status(401).json({ error: 'Usuario no encontrado.' });
    }

    // Si no manejas contraseñas cifradas:
    if (user.password !== password) {
      return res.status(401).json({ error: 'Contraseña incorrecta.' });
    }

    // En caso de éxito
    res.json({ message: 'Inicio de sesión exitoso', user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al iniciar sesión.' });
  }
});

export default router;
