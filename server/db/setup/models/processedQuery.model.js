const { DataTypes: DT, NOW } = require('sequelize')
module.exports = (sequelize) => {
  sequelize.define('processedQuery', {
    uuid: {
      allowNull: false,
      primaryKey: true,
      type: DT.STRING
    },
    posts: DT.TEXT,
    unfetchedQueries: DT.TEXT,
    fetchedAt: {
      type: DT.DATE,
      defaultValue: NOW
    },
    queryString: DT.STRING,
    requestType: DT.STRING
  })
}

// assoc
//  domain
//  queryString

// const querySchema = new mongoose.Schema({
//   vids: [{
//     title: String,
//     postId: String,
//     subreddits: [],
//     upVotes: Number,
//     upVoteRatio: Number,
//     media_url: String,
//     iframe_src: String,
//     urlProcessing: { type: String, enum: ["none", "transform", "otherProp", "fetchHTML"] },
//     media_type: { type: String, enum: ['video', 'image', 'gif', 'unknown'] },
//     crossPostTitle: String
//   }],
//   images: [{
//     title: String,
//     postId: String,
//     subreddits: [],
//     upVotes: Number,
//     upVoteRatio: Number,
//     media_url: String,
//     iframe_src: String,
//     urlProcessing: { type: String, enum: ["none", "transform", "otherProp", "fetchHTML"] },
//     media_type: { type: String, enum: ['video', 'image', 'gif', 'unknown'] },
//     crossPostTitle: String
//   }],
//   gifs: [{
//     title: String,
//     postId: String,
//     subreddits: [],
//     upVotes: Number,
//     upVoteRatio: Number,
//     media_url: String,
//     iframe_src: String,
//     urlProcessing: { type: String, enum: ["none", "transform", "otherProp", "fetchHTML"] },
//     media_type: { type: String, enum: ['video', 'image', 'gif', 'unknown'] },
//     crossPostTitle: String
//   }],
//   unknown: [{
//     title: String,
//     postId: String,
//     subreddits: [],
//     upVotes: Number,
//     upVoteRatio: Number,
//     media_url: String,
//     iframe_src: String,
//     urlProcessing: { type: String, enum: ["none", "transform", "otherProp", "fetchHTML"] },
//     media_type: { type: String, enum: ['video', 'image', 'gif', 'unknown'] },
//     crossPostTitle: String
//   }]
// })

// var commentsSchema = new mongoose.Schema({
//   postId: String,
//   comments: []
// })


// module.exports = {
//   AnimalQuery: mongoose.model('AnimalQuery', querySchema),
//   AnimalComments: mongoose.model('AnimalComments', commentsSchema)
// }


// queryString: String,
//   // predecessors: [{ queryString: String, count: Number }],
//   // antecedents: [{ queryString: String, count: Number }],
// count: Number,
// used: { type: Date, default: null },
// selfInserted: { type: Boolean, default: false },
// isSpecialCharacter: Boolean,

// association
// domain: String
