const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const StudyGroup = require('../models/StudyGroup');
const Match = require('../models/Match');
const auth = require('../middleware/auth');

// @route   GET api/study-groups
// @desc    Get all study groups
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const studyGroups = await StudyGroup.find().sort({ createdAt: -1 });
    res.json(studyGroups);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/study-groups/:id
// @desc    Get study group by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const studyGroup = await StudyGroup.findById(req.params.id);
    if (!studyGroup) {
      return res.status(404).json({ msg: 'Study group not found' });
    }
    res.json(studyGroup);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Study group not found' });
    }
    res.status(500).send('Server error');
  }
});

// @route   POST api/study-groups
// @desc    Create a study group from a match
// @access  Private
router.post('/', [auth, [
  check('matchId', 'Match ID is required').not().isEmpty(),
]], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { matchId } = req.body;

  try {
    const match = await Match.findById(matchId);
    if (!match) {
      return res.status(404).json({ msg: 'Match not found' });
    }

    const newStudyGroup = new StudyGroup({
      name: `${match.profileA.name} & ${match.profileB.name} Study Group`,
      members: [
        { profileId: match.profileA.id, name: match.profileA.name },
        { profileId: match.profileB.id, name: match.profileB.name },
      ],
      subjects: match.commonSubjects,
    });

    const studyGroup = await newStudyGroup.save();
    res.json(studyGroup);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT api/study-groups/:id
// @desc    Update a study group
// @access  Private
router.put('/:id', [auth, [
  check('name', 'Name is required').not().isEmpty(),
]], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, members, subjects } = req.body;

  try {
    let studyGroup = await StudyGroup.findById(req.params.id);
    if (!studyGroup) {
      return res.status(404).json({ msg: 'Study group not found' });
    }

    studyGroup = await StudyGroup.findByIdAndUpdate(
      req.params.id,
      { $set: { name, members, subjects } },
      { new: true }
    );

    res.json(studyGroup);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Study group not found' });
    }
    res.status(500).send('Server error');
  }
});

// @route   DELETE api/study-groups/:id
// @desc    Delete a study group
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const studyGroup = await StudyGroup.findById(req.params.id);
    if (!studyGroup) {
      return res.status(404).json({ msg: 'Study group not found' });
    }

    await StudyGroup.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Study group removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Study group not found' });
    }
    res.status(500).send('Server error');
  }
});

module.exports = router;