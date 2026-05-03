import express from 'express';
import { 
  getReservas, 
  getReservaById, 
  createReserva, 
  updateReserva, 
  deleteReserva,
  getReservasByUsuario
} from '../controllers/reservas.controller.js';

const router = express.Router();

// Rutas Reservas
router.get('/', getReservas);
router.get('/:id', getReservaById);
router.post('/', createReserva);
router.put('/:id', updateReserva);
router.delete('/:id', deleteReserva);
router.get('/usuario/:usuarioId', getReservasByUsuario);

export default router;