import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/database.js';

// Importar rutas
import usuariosRoutes from './routes/usuarios.routes.js';
import espaciosRoutes from './routes/espacios.routes.js';
import reservasRoutes from './routes/reservas.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas API
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/espacios', espaciosRoutes);
app.use('/api/reservas', reservasRoutes);

// Ruta raiz
app.get('/', (req, res) => {
  res.json({
    message: '✅ API Reserva Espacios Casa Cultural',
    version: '1.0.0',
    endpoints: {
      usuarios: '/api/usuarios',
      espacios: '/api/espacios',
      reservas: '/api/reservas'
    }
  });
});

// Iniciar servidor
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  });
};

startServer();

export default app;