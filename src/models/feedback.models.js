// src/models/feedback.model.js
const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, max_length: 120 },
    description: { type: String, required: true, minlength: 20 },
    category: {
      type: String,
      enum: ["Bug", "Feature Request", "Improvement", "Other"],
      required: true,
    },
    status: {
      type: String,
      enum: ["New", "In Review", "Resolved"],
      default: "New",
    },
    submitterName: String,
    submitterEmail: {
      type: String,
      match: /.+\@.+\..+/,
    },

    // AI Fields
    ai_category: String,
    ai_sentiment: {
      type: String,
      enum: ["Positive", "Neutral", "Negative"],
    },
    ai_priority: Number,
    ai_summary: String,
    ai_tags: [String],
    ai_processed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Indexes
feedbackSchema.index({ status: 1 });
feedbackSchema.index({ category: 1 });
feedbackSchema.index({ ai_priority: -1 });
feedbackSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Feedback", feedbackSchema);