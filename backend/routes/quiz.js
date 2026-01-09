const express = require('express');
const router = express.Router();
const QuizResult = require('../models/QuizResult');
const { protect } = require('../middleware/auth');

// @route   POST /api/quiz/submit
// @desc    Submit quiz results
// @access  Private
router.post('/submit', protect, async (req, res) => {
  try {
    const { caseId, score, answers } = req.body;

    const quizResult = await QuizResult.create({
      userId: req.user._id,
      caseId,
      score,
      answers
    });

    res.status(201).json({
      success: true,
      data: quizResult
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/quiz/results
// @desc    Get all quiz results for current user
// @access  Private
router.get('/results', protect, async (req, res) => {
  try {
    const results = await QuizResult.find({ userId: req.user._id })
      .populate('caseId', 'caseNumber')
      .sort({ submittedAt: -1 });

    res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/quiz/results/:caseId
// @desc    Get quiz results for specific case
// @access  Private
router.get('/results/:caseId', protect, async (req, res) => {
  try {
    const results = await QuizResult.find({ 
      userId: req.user._id,
      caseId: req.params.caseId
    }).sort({ submittedAt: -1 });

    res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/quiz/stats
// @desc    Get quiz statistics for current user
// @access  Private
router.get('/stats', protect, async (req, res) => {
  try {
    const results = await QuizResult.find({ userId: req.user._id });

    const stats = {
      totalQuizzes: results.length,
      averageScore: results.length > 0 
        ? (results.reduce((sum, r) => sum + r.score, 0) / results.length).toFixed(2)
        : 0,
      perfectScores: results.filter(r => r.score === 5).length,
      scoreDistribution: {
        excellent: results.filter(r => r.score >= 4).length,
        good: results.filter(r => r.score === 3).length,
        needsImprovement: results.filter(r => r.score < 3).length
      }
    };

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
