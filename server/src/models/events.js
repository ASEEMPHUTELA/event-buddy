'use strict';
const { DataTypes } = require('sequelize');
const sequelize = require('../connections/sequelize/index');


const Events = sequelize.define('events', {
  title: {
    type: DataTypes.STRING,
  },
  date: {
    type: DataTypes.DATE,
  },
  location: {
    type: DataTypes.STRING,
  },
  description: {
    type: DataTypes.STRING,
  },
  createdby: {
    type: DataTypes.STRING,
  },
}, {
  timestamps: true,
  paranoid: true,
});


module.exports = Events;
