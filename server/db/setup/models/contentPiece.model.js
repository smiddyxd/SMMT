const { DataTypes: DT } = require('sequelize')
module.exports = (sequelize) => {
  sequelize.define('contentPiece', {
    uuid: {
      allowNull: false,
      primaryKey: true,
      type: DT.STRING
    },
    postId: DT.STRING,
    title: DT.TEXT,
    upVotes: DT.INTEGER,
    upVoteRatio: DT.FLOAT,
    media_url: DT.TEXT,
    media_type: DT.STRING,
    iframe_src: DT.TEXT,
    urlProcessing: DT.STRING,
    crossPostTitles: DT.TEXT,
    subreddits: DT.STRING,
    created: DT.DATE,
    thumbnails: DT.TEXT
  })
}

// assoc
// processedquery
// sub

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
