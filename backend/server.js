import express from 'express';
import cors from 'cors';
import usersRouter from './Routes/users.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Montar ruta de usuarios
app.use('/api/users', usersRouter);


app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hola desde el backend!' });
});

app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
