id: {
  allowNull: false,
    autoIncrement: true,
      primaryKey: true,
        type: DataTypes.INTEGER
},
username: {
  allowNull: false,
    type: DataTypes.STRING,
      unique: true,
        validate: {
    // We require usernames to have length of at least 3, and
    // only use letters, numbers and underscores.
    is: /^\w{3,}$/
  }
id: {
  allowNull: false,
    autoIncrement: true,
      primaryKey: true,
        type: DataTypes.INTEGER
},
name: {
  allowNull: false,
    type: DataTypes.STRING
},
  id: {
    allowNull: false,
      autoIncrement: true,
        primaryKey: true,
          type: DataTypes.INTEGER
  },
  type: {
    allowNull: false,
      type: DataTypes.STRING,
		},
  // type: {
  // 	allowNull: false,
  // 	type: DataTypes.STRING,
  // 	validate: {
  // 		isIn: [['string', 'wind', 'percussion']]
  // 	}
  // },
  purchaseDate: {
    allowNull: false,
      type: DataTypes.DATE
  },
