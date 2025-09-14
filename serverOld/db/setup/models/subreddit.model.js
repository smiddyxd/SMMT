const { DataTypes, NOW } = require('sequelize')
module.exports = (sequelize) => {
  sequelize.define('subreddit', {
    name: {
      allowNull: false,
      type: DataTypes.STRING,
      unique: true,
      primaryKey: true
    },
    selfInserted: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    hotLastFetched: {
      type: DataTypes.DATE,
      defaultValue: 0
    },
    fetchHotInterval: {
      type: DataTypes.INTEGER,
      defaultValue: null
    },
    topDayLastFetched: {
      type: DataTypes.DATE,
      defaultValue: 0
    },
    fetchTopDayInterval: {
      type: DataTypes.INTEGER,
      defaultValue: null
    },
    dataFetchedAt: {
      type: DataTypes.DATE,
      defaultValue: null
    },
    shortDescription: DataTypes.STRING,
    longDescription: DataTypes.TEXT,
    descriptionPanel: DataTypes.TEXT,
    advertiserCategory: DataTypes.STRING,
    activeUserCount: DataTypes.INTEGER,
    subscribers: DataTypes.INTEGER,
    subCreatedAt: DataTypes.DATE,
    postsPerHour: {
      type: DataTypes.FLOAT,
      defaultValue: 0
    }
  });
};

// fetchHotInterval
// hotLastFetched
// topDayLastFetched
