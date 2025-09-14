function applyExtraSetup(sequelize) {
	const { 
		domain,
		DSA,
		domainLinkedTo,
		subreddit,
		subredditL, 
		subredditLT,
		processedQuery,
		queryString,
	} = sequelize.models;
	// orchestra.hasMany(instrument);
	// instrument.belongsTo(orchestra);

	// subredditL.hasOne(subredditLT, { foreignKey: 'id', as: 'type', through: 'subredditLTA' })
	// subredditLT.belongsToMany(subredditL, { through: 'subredditLTA'})

	subredditL.hasOne(subredditLT)
	subredditLT.belongsToMany(subredditL, { through: 'subredditLTA' })

	subreddit.belongsToMany(subredditL, { through: 'subredditLA' })
	subredditL.belongsToMany(subreddit, { through: 'subredditLA' })

	subreddit.belongsToMany(domain, { through: DSA })
	domain.belongsToMany(subreddit, { through: DSA })

	DSA.belongsToMany(domain, { through: 'DSALinkedFrom' })
	domain.belongsToMany(DSA, { through: 'DSALinkedFrom' })

	domain.belongsToMany(domain, { through: domainLinkedTo, as: 'linkedToDomain' })

	domain.hasMany(queryString)
	queryString.belongsTo(domain)

	subreddit.hasMany(processedQuery)
	processedQuery.belongsTo(subreddit)
}

module.exports = { applyExtraSetup };
