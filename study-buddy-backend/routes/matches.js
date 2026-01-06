const express = require('express');
const router = express.Router();
const Profile = require('../models/Profile');
const Match = require('../models/Match');
const auth = require('../middleware/auth');

// @route   GET api/matches
// @desc    Get all matches
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const matches = await Match.find().sort({ createdAt: -1 });
    res.json(matches);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/matches/generate
// @desc    Generate matches from profiles
// @access  Private
router.post('/generate', auth, async (req, res) => {
  try {
    const profiles = await Profile.find();
    console.log('Found profiles:', profiles.length);
    console.log('Profiles:', profiles.map(p => ({ name: p.name, subjects: p.subjects })));

    // Clear existing matches
    await Match.deleteMany({});

    const matches = [];

    for (let i = 0; i < profiles.length; i++) {
      for (let j = i + 1; j < profiles.length; j++) {
        // Only match profiles from different users
        if (profiles[i].user.toString() === profiles[j].user.toString()) {
          continue;
        }
        const common = profiles[i].subjects.filter((s) =>
          profiles[j].subjects.includes(s)
        );
        console.log(`Comparing ${profiles[i].name} (${profiles[i].subjects}) with ${profiles[j].name} (${profiles[j].subjects}) - Common: ${common}`);
        if (common.length > 0) {
          const match = new Match({
            profileA: { id: profiles[i]._id, name: profiles[i].name },
            profileB: { id: profiles[j]._id, name: profiles[j].name },
            commonSubjects: common,
          });
          await match.save();
          matches.push(match);
        }
      }
    }

    console.log('Generated matches:', matches.length);
    res.json(matches);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   DELETE api/matches/:id
// @desc    Delete a match
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const match = await Match.findById(req.params.id);
    if (!match) {
      return res.status(404).json({ msg: 'Match not found' });
    }

    await Match.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Match removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Match not found' });
    }
    res.status(500).send('Server error');
  }
});

module.exports = router;