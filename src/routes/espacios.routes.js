import express from 'express';
import { 
  getEspacios, 
  getEspacioById, 
  createEspacio, 
  updateEspacio, 
  deleteEspacio,
  getEspaciosDisponibles
} from '../controllers/espacios.controller.js';

const router = express.Router();

// Rutas Espacios
router.get('/', getEspacios);
router.get('/disponibles', getEspaciosDisponibles);
router.get('/:id', getEspacioById);
router.post('/', createEspacio);
router.put('/:id', updateEspacio);
router.delete('/:id', deleteEspacio);

export default router;