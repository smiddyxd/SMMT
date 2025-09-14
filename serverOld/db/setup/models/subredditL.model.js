const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  sequelize.define('subredditL', {
    name: {
      allowNull: false,
      type: DataTypes.STRING,
      unique: true,
      primaryKey: true,
    }
  });
};
