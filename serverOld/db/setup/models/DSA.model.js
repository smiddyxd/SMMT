const { DataTypes: DT } = require('sequelize')
module.exports = (sequelize) => {
  sequelize.define('DSA', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DT.INTEGER
    },
    used: DT.BOOLEAN,
    manual: DT.BOOLEAN
  });
};
