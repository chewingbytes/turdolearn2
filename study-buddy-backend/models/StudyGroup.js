const mongoose = require('mongoose');

const StudyGroupSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  members: [{
    profileId: { type: mongoose.Schema.Types.ObjectId, ref: 'Profile' },
    name: String,
  }],
  subjects: [{
    type: String,
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('StudyGroup', StudyGroupSchema);