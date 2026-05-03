import Espacio from '../models/Espacio.js';

// Obtener todos los espacios
export const getEspacios = async (req, res) => {
  try {
    const espacios = await Espacio.findAll();
    res.json(espacios);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener un espacio por id
export const getEspacioById = async (req, res) => {
  try {
    const espacio = await Espacio.findByPk(req.params.id);
    if (!espacio) return res.status(404).json({ message: 'Espacio no encontrado' });
    res.json(espacio);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Crear nuevo espacio
export const createEspacio = async (req, res) => {
  try {
    const nuevoEspacio = await Espacio.create(req.body);
    res.status(201).json(nuevoEspacio);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Actualizar espacio
export const updateEspacio = async (req, res) => {
  try {
    const espacio = await Espacio.findByPk(req.params.id);
    if (!espacio) return res.status(404).json({ message: 'Espacio no encontrado' });
    
    await espacio.update(req.body);
    res.json(espacio);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Eliminar espacio
export const deleteEspacio = async (req, res) => {
  try {
    const espacio = await Espacio.findByPk(req.params.id);
    if (!espacio) return res.status(404).json({ message: 'Espacio no encontrado' });
    
    await espacio.destroy();
    res.json({ message: 'Espacio eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener solo espacios disponibles
export const getEspaciosDisponibles = async (req, res) => {
  try {
    const espacios = await Espacio.findAll({ where: { disponible: true } });
    res.json(espacios);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};