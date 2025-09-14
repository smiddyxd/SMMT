const { DataTypes: DT } = require('sequelize')
module.exports = (sequelize) => {
  sequelize.define('queryString', {
    uuid: {
      allowNull: false,
      primaryKey: true,
      type: DT.STRING
    },
    queryString: DT.STRING,
    count: DT.INTEGER,
    processed: DT.BOOLEAN,
    selfInserted: DT.BOOLEAN
  }, {
    indexes: [{
      name: 'by_count',
      fields: [{ attribute: 'domainName', order: 'ASC' }, { attribute: 'count', order: 'DESC' }]
      // fields: [{ attribute: 'count', order: 'DESC' }]
    }]})
} 

// association
// domain
// processedquery

// queryString: String,
//   // predecessors: [{ queryString: String, count: Number }],
//   // antecedents: [{ queryString: String, count: Number }],
// count: Number,
// used: { type: Date, default: null },
// selfInserted: { type: Boolean, default: false },
// isSpecialCharacter: Boolean,
