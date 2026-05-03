import Reserva from '../models/Reserva.js';
import Usuario from '../models/Usuario.js';
import Espacio from '../models/Espacio.js';
import { Op } from 'sequelize';

// Obtener todas las reservas con datos relacionados
export const getReservas = async (req, res) => {
  try {
    const reservas = await Reserva.findAll({
      include: [
        { model: Usuario, attributes: ['id', 'nombre', 'email'] },
        { model: Espacio, attributes: ['id', 'nombre', 'tipo'] }
      ]
    });
    res.json(reservas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener una reserva por id
export const getReservaById = async (req, res) => {
  try {
    const reserva = await Reserva.findByPk(req.params.id, {
      include: [Usuario, Espacio]
    });
    if (!reserva) return res.status(404).json({ message: 'Reserva no encontrada' });
    res.json(reserva);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Crear nueva reserva
export const createReserva = async (req, res) => {
  try {
    const { usuarioId, espacioId, fecha_reserva, hora_inicio, hora_fin } = req.body;

    // ✅ Validacion 1: Verificar que el usuario existe
    const usuarioExiste = await Usuario.findByPk(usuarioId);
    if (!usuarioExiste) {
      return res.status(404).json({ message: '❌ El usuario indicado no existe' });
    }

    // ✅ Validacion 2: Verificar que el espacio existe
    const espacioExiste = await Espacio.findByPk(espacioId);
    if (!espacioExiste) {
      return res.status(404).json({ message: '❌ El espacio indicado no existe' });
    }

    // ✅ Validacion 3: Verificar que el espacio esta disponible en ese horario
    const reservaExistente = await Reserva.findOne({
      where: {
        espacioId,
        fecha_reserva,
        [Op.or]: [
          { hora_inicio: { [Op.between]: [hora_inicio, hora_fin] } },
          { hora_fin: { [Op.between]: [hora_inicio, hora_fin] } }
        ]
      }
    });

    if (reservaExistente) {
      return res.status(409).json({ 
        message: '❌ Este espacio ya esta reservado en el horario seleccionado',
        reserva_ocupada: reservaExistente
      });
    }

    const nuevaReserva = await Reserva.create(req.body);
    const reservaCompleta = await Reserva.findByPk(nuevaReserva.id, {
      include: [Usuario, Espacio]
    });

    res.status(201).json({
      message: '✅ Reserva creada exitosamente',
      reserva: reservaCompleta
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Actualizar reserva
export const updateReserva = async (req, res) => {
  try {
    const reserva = await Reserva.findByPk(req.params.id);
    if (!reserva) return res.status(404).json({ message: 'Reserva no encontrada' });
    
    await reserva.update(req.body);
    const reservaActualizada = await Reserva.findByPk(req.params.id, {
      include: [Usuario, Espacio]
    });
    res.json(reservaActualizada);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Eliminar reserva
export const deleteReserva = async (req, res) => {
  try {
    const reserva = await Reserva.findByPk(req.params.id);
    if (!reserva) return res.status(404).json({ message: 'Reserva no encontrada' });
    
    await reserva.destroy();
    res.json({ message: 'Reserva eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener reservas por usuario
export const getReservasByUsuario = async (req, res) => {
  try {
    const reservas = await Reserva.findAll({
      where: { usuarioId: req.params.usuarioId },
      include: [Espacio]
    });
    res.json(reservas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};