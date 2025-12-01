const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Campaign = require('../models/Campaign');

// @route   POST api/campaigns
// @desc    Create a campaign
// @access  Private
router.post('/', auth, async (req, res) => {
  const {
    name,
    status,
    category,
    conversionGoal,
    startDate,
    endDate,
    origin,
    description,
    complement,
  } = req.body;

  try {
    const newCampaign = new Campaign({
      user: req.user.id,
      name,
      status,
      category,
      conversionGoal,
      startDate,
      endDate,
      origin,
      description,
      complement,
    });

    const campaign = await newCampaign.save();
    res.json(campaign);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/campaigns
// @desc    Get all campaigns for a user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const campaigns = await Campaign.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(campaigns);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/campaigns/:id
// @desc    Update a campaign
// @access  Private
router.put('/:id', auth, async (req, res) => {
  const {
    name,
    status,
    category,
    conversionGoal,
    startDate,
    endDate,
    origin,
    description,
    complement,
  } = req.body;

  // Build campaign object
  const campaignFields = {};
  if (name) campaignFields.name = name;
  if (status) campaignFields.status = status;
  if (category) campaignFields.category = category;
  if (conversionGoal) campaignFields.conversionGoal = conversionGoal;
  if (startDate) campaignFields.startDate = startDate;
  if (endDate) campaignFields.endDate = endDate;
  if (origin) campaignFields.origin = origin;
  if (description) campaignFields.description = description;
  if (complement) campaignFields.complement = complement;

  try {
    let campaign = await Campaign.findById(req.params.id);

    if (!campaign) return res.status(404).json({ msg: 'Campaign not found' });

    // Make sure user owns campaign
    if (campaign.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    campaign = await Campaign.findByIdAndUpdate(
      req.params.id,
      { $set: campaignFields },
      { new: true }
    );

    res.json(campaign);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});


// @route   DELETE api/campaigns/:id
// @desc    Delete a campaign
// @access  Private
router.delete('/:id', auth, async (req, res) => {
    try {
      let campaign = await Campaign.findById(req.params.id);
  
      if (!campaign) return res.status(404).json({ msg: 'Campaign not found' });
  
      // Make sure user owns campaign
      if (campaign.user.toString() !== req.user.id) {
        return res.status(401).json({ msg: 'Not authorized' });
      }
  
      await Campaign.findByIdAndDelete(req.params.id);
  
      res.json({ msg: 'Campaign removed' });
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  });

module.exports = router;
