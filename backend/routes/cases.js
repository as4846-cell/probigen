const express = require('express');
const router = express.Router();
const CaseFile = require('../models/CaseFile');
const { protect } = require('../middleware/auth');

// @route   POST /api/cases
// @desc    Create a new case file
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const caseData = {
      ...req.body,
      userId: req.user._id,
      submittedBy: req.user.name
    };

    const caseFile = await CaseFile.create(caseData);

    res.status(201).json({
      success: true,
      data: caseFile
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/cases
// @desc    Get all educational case files
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const cases = await CaseFile.find({ isEducational: true })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: cases.length,
      data: cases
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/cases/:id
// @desc    Get single case file by ID
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const caseFile = await CaseFile.findById(req.params.id)
      .populate('userId', 'name email');

    if (!caseFile) {
      return res.status(404).json({
        success: false,
        message: 'Case file not found'
      });
    }

    res.status(200).json({
      success: true,
      data: caseFile
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/cases/user/me
// @desc    Get all cases created by current user
// @access  Private
router.get('/user/me', protect, async (req, res) => {
  try {
    const cases = await CaseFile.find({ userId: req.user._id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: cases.length,
      data: cases
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   DELETE /api/cases/:id
// @desc    Delete a case file
// @access  Private (only owner)
router.delete('/:id', protect, async (req, res) => {
  try {
    const caseFile = await CaseFile.findById(req.params.id);

    if (!caseFile) {
      return res.status(404).json({
        success: false,
        message: 'Case file not found'
      });
    }

    // Check if user owns the case file
    if (caseFile.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this case'
      });
    }

    await caseFile.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Case file deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
