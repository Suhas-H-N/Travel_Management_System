const Review = require('../models/Review');

// @desc  Get reviews for a target (hotel/transport/package)
// @route GET /api/reviews/:targetType/:targetId
exports.getReviews = async (req, res) => {
  try {
    const { targetType, targetId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const validTypes = ['Hotel', 'Transport', 'Package'];
    if (!validTypes.includes(targetType)) {
      return res.status(400).json({ success: false, message: 'Invalid target type' });
    }

    const reviews = await Review.find({ targetType, targetId, isApproved: true })
      .populate('userId', 'name profileImage')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Review.countDocuments({ targetType, targetId, isApproved: true });
    res.json({ success: true, reviews, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc  Create a review
// @route POST /api/reviews
exports.createReview = async (req, res) => {
  try {
    const { targetType, targetId, rating, title, body } = req.body;

    if (!targetType || !targetId || !rating) {
      return res.status(400).json({ success: false, message: 'targetType, targetId, and rating are required' });
    }
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5' });
    }

    const review = await Review.create({ userId: req.user._id, targetType, targetId, rating, title, body });
    res.status(201).json({ success: true, review });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc  Delete a review (owner or admin)
// @route DELETE /api/reviews/:id
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ success: false, message: 'Review not found' });
    if (review.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    await review.deleteOne();
    res.json({ success: true, message: 'Review deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
