'use strict';
const { DataTypes } = require('sequelize');
const sequelize = require('../connections/sequelize/index');


const Users = sequelize.define('users', {
  name: {
    type: DataTypes.STRING,
  },
  email: {
    type: DataTypes.STRING,
  },
  password: {
    type: DataTypes.STRING,
  },
  role: {
    type: DataTypes.STRING,
  },
}, {
  tableName: 'users',
  timestamps: true,
  paranoid: true,
});

module.exports = Users;
