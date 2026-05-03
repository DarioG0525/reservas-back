import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Usuario from './Usuario.js';
import Espacio from './Espacio.js';

const Reserva = sequelize.define('Reserva', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  fecha_reserva: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  hora_inicio: {
    type: DataTypes.TIME,
    allowNull: false
  },
  hora_fin: {
    type: DataTypes.TIME,
    allowNull: false
  },
  estado: {
    type: DataTypes.ENUM('pendiente', 'confirmada', 'cancelada', 'finalizada'),
    defaultValue: 'confirmada'
  },
  observaciones: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'reservas',
  timestamps: true
});

// Definir relaciones
Usuario.hasMany(Reserva, { foreignKey: 'usuarioId' });
Reserva.belongsTo(Usuario, { foreignKey: 'usuarioId' });

Espacio.hasMany(Reserva, { foreignKey: 'espacioId' });
Reserva.belongsTo(Espacio, { foreignKey: 'espacioId' });

export default Reserva;