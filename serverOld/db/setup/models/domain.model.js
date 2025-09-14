const { DataTypes } = require('sequelize')
module.exports = (sequelize) => {
  sequelize.define('domain', {
    name: {
      allowNull: false,
      type: DataTypes.STRING,
      unique: true,
      primaryKey: true
    },
    description: DataTypes.STRING,
    active: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  });
};
