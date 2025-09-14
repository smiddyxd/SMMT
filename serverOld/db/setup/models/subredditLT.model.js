const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  sequelize.define('subredditLT', {
    name: {
      allowNull: false,
      type: DataTypes.STRING,
      unique: true,
      primaryKey: true,
    },
    color: {
      allowNull: false,
      type: DataTypes.STRING,
      unique: true,
    },
  });
};
