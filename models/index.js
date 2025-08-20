// models/index.js
require('dotenv').config();
const { Sequelize, DataTypes, Model } = require('sequelize');

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,      // optional: quiet logs
  pool: { max: 10, min: 0, acquire: 30000, idle: 10000 },
});

class User extends Model {}
User.init({
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: true, unique: true },
  password: { type: DataTypes.STRING, allowNull: true }
}, { sequelize, modelName: 'user' });

class Board extends Model {}
Board.init({
  title: { type: DataTypes.STRING, allowNull: false },
  listIds: { type: DataTypes.ARRAY(DataTypes.INTEGER), defaultValue: [] }
}, { sequelize, modelName: 'board' });

class List extends Model {}
List.init({
  title: { type: DataTypes.STRING, allowNull: false },
  taskIds: { type: DataTypes.ARRAY(DataTypes.INTEGER), defaultValue: [] }
}, { sequelize, modelName: 'list' });

class Task extends Model {}
Task.init({
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  priority: { type: DataTypes.ENUM('low', 'medium', 'high'), allowNull: false, defaultValue: 'medium' },
  createdAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }
}, { sequelize, modelName: 'task', timestamps: false });

// Associations
User.hasMany(Board, { foreignKey: 'userId' });
Board.belongsTo(User, { foreignKey: 'userId' });

Board.hasMany(List, { foreignKey: 'boardId' });
List.belongsTo(Board, { foreignKey: 'boardId' });

List.hasMany(Task, { foreignKey: 'listId' });
Task.belongsTo(List, { foreignKey: 'listId' });

module.exports = { sequelize, User, Board, List, Task };
