const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const Profile = require('../models/Profile');
const auth = require('../middleware/auth');

// @route   GET api/profiles
// @desc    Get all profiles
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const profiles = await Profile.find().sort({ createdAt: -1 });
    res.json(profiles);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/profiles/:id
// @desc    Get profile by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) {
      return res.status(404).json({ msg: 'Profile not found' });
    }
    res.json(profile);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Profile not found' });
    }
    res.status(500).send('Server error');
  }
});

// @route   POST api/profiles
// @desc    Create a profile
// @access  Private
router.post('/', [auth, [
  check('name', 'Name is required').not().isEmpty(),
  check('subjects', 'Subjects are required').isArray({ min: 1 }),
]], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, subjects } = req.body;

  try {
    const newProfile = new Profile({
      user: req.user.id,
      name,
      subjects,
    });

    const profile = await newProfile.save();
    res.json(profile);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT api/profiles/:id
// @desc    Update a profile
// @access  Private
router.put('/:id', [auth, [
  check('name', 'Name is required').not().isEmpty(),
  check('subjects', 'Subjects are required').isArray({ min: 1 }),
]], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, subjects } = req.body;

  try {
    let profile = await Profile.findById(req.params.id);
    if (!profile) {
      return res.status(404).json({ msg: 'Profile not found' });
    }

    // Check user
    if (profile.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'User not authorized' });
    }

    profile = await Profile.findByIdAndUpdate(
      req.params.id,
      { $set: { name, subjects } },
      { new: true }
    );

    res.json(profile);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Profile not found' });
    }
    res.status(500).send('Server error');
  }
});

// @route   DELETE api/profiles/:id
// @desc    Delete a profile
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) {
      return res.status(404).json({ msg: 'Profile not found' });
    }

    // Check user
    if (profile.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'User not authorized' });
    }

    await Profile.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Profile removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Profile not found' });
    }
    res.status(500).send('Server error');
  }
});

module.exports = router;