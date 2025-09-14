const { Sequelize } = require('sequelize');
const { applyExtraSetup } = require('./extra-setup');

// In a real app, you should keep the database connection URL as an environment variable.
// But for this example, we will just use a local SQLite database.
// const sequelize = new Sequelize(process.env.DB_CONNECTION_URL);
const sequelize = new Sequelize(
	'smmt',
	'root',
	'deinvater123', {
		host: 'localhost',
		dialect: 'mysql',
		timezone: '+01:00',
		dialectOptions: {
			useUTC: false, //for reading from database
			dateStrings: true,
			typeCast: true
		},
		define: {
			charset: 'utf16',
			collate: 'utf16_general_ci'
		},
		logging: false,
		retry: {
        match: [/Deadlock/i],
        max: 9999
    }
	}
)

// const sequelize = new Sequelize({
// 	dialect: 'sqlite',
// 	storage: 'sqlite-example-database/example-db.sqlite',
// 	logQueryParameters: true,
// 	benchmark: true
// });

const modelDefiners = [
	require('./models/domain.model'), 
	require('./models/DSA.model'),
	require('./models/domainLinkedTo.model'),
	require('./models/subreddit.model'),
	require('./models/subredditL.model'),
	require('./models/subredditLT.model'),
	require('./models/processedQuery.model'),
	require('./models/queryString.model'),
	require('./models/contentPiece.model'),
	// Add more models here...
	// require('./models/item'),
];

// We define all models according to their files.
for (const modelDefiner of modelDefiners) {
	modelDefiner(sequelize);
}

// We execute any extra setup after the models are defined, such as adding associations.
applyExtraSetup(sequelize);

// We export the sequelize connection instance to be used around our app.
module.exports = sequelize;
