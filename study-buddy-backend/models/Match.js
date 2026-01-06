const mongoose = require('mongoose');

const MatchSchema = new mongoose.Schema({
  profileA: {
    id: { type: mongoose.Schema.Types.ObjectId, ref: 'Profile' },
    name: String,
  },
  profileB: {
    id: { type: mongoose.Schema.Types.ObjectId, ref: 'Profile' },
    name: String,
  },
  commonSubjects: [{
    type: String,
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Match', MatchSchema);