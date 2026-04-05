// src/controllers/feedback.controller.js
const Feedback = require("../models/feedback.model");
const { analyzeFeedback } = require("../services/gemini.service");

// CREATE FEEDBACK
exports.createFeedback = async (req, res) => {
  try {
    const { title, description, category, submitterName, submitterEmail } = req.body;

    // Validation
    if (!title || description.length < 20) {
      return res.status(400).json({
        success: false,
        message: "Invalid input",
      });
    }

    let feedback = await Feedback.create({
      title,
      description,
      category,
      submitterName,
      submitterEmail,
    });

    // Call Gemini
    const aiData = await analyzeFeedback(title, description);

    if (aiData) {
      feedback.ai_category = aiData.category;
      feedback.ai_sentiment = aiData.sentiment;
      feedback.ai_priority = aiData.priority_score;
      feedback.ai_summary = aiData.summary;
      feedback.ai_tags = aiData.tags;
      feedback.ai_processed = true;

      await feedback.save();
    }

    res.status(201).json({
      success: true,
      data: feedback,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// GET ALL (filters + pagination ✔)
exports.getAllFeedback = async (req, res) => {
  try {
    const { category, status, page = 1, limit = 10 } = req.query;

    let filter = {};
    if (category) filter.category = category;
    if (status) filter.status = status;

    const feedback = await Feedback.find(filter)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    res.json({ success: true, data: feedback });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// UPDATE STATUS
exports.updateFeedback = async (req, res) => {
  try {
    const { status } = req.body;

    const feedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json({ success: true, data: feedback });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// DELETE
exports.deleteFeedback = async (req, res) => {
  try {
    await Feedback.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Deleted" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};