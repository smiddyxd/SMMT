const { DataTypes } = require('sequelize')
module.exports = (sequelize) => {
  sequelize.define('domainLinkedTo', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    }
  });
};
