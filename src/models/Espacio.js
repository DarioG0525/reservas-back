import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Espacio = sequelize.define('Espacio', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  tipo: {
    type: DataTypes.ENUM('sala_danza', 'estudio_grabacion', 'salon_pintura', 'laboratorio_fotografia', 'otro'),
    allowNull: false
  },
  capacidad: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  descripcion: {
    type: DataTypes.TEXT
  },
  horario_disponible: {
    type: DataTypes.STRING,
    defaultValue: '08:00 - 22:00'
  },
  precio_hora: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  disponible: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'espacios',
  timestamps: true
});

export default Espacio;