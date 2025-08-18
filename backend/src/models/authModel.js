
import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

export const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'user',
    validate: {
      isIn: [['user', 'admin', 'superadmin']]
    }
  },
}, {
  tableName: 'users',
  timestamps: true, 
});

export const createUser = async (name, email, hashedPassword, role = 'user') => {
  const user = await User.create({ name, email, password: hashedPassword, role });
  return user.id;
};

export const findUserByEmail = async (email) => {
  const user = await User.findOne({ where: { email } });
  return user;
};
