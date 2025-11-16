'use strict';
const { DataTypes } = require('sequelize');
const sequelize = require('../connections/sequelize/index');

const Registrations = sequelize.define('registrations', {
  user_id: {
    type: DataTypes.INTEGER,
  },
  event_id: {
    type: DataTypes.INTEGER,
  },
  qr_code: {
    type: DataTypes.TEXT,
  },
}, {
  timestamps: true,
  tableName: 'registrations',
  paranoid: true,
});


module.exports = Registrations;
