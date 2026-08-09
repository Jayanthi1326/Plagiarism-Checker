// models/Submission.js
// Represents a single plagiarism check a user ran.
// Stores the submitted text, the overall similarity score, and the
// detailed list of matched sentences/phrases with their source document.

const mongoose = require("mongoose");

// Sub-schema for one matched sentence (embedded, not a separate collection,
// since matches only ever make sense in the context of their submission).
const matchSchema = new mongoose.Schema(
  {
    sentence: {
      type: String, // the sentence from the SUBMITTED text
      required: true,
    },
    matchedText: {
      type: String, // the overlapping sentence found in the source document
      required: true,
    },
    sourceDocument: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Document",
    },
    sourceTitle: {
      type: String, // denormalized copy of the doc title, handy for display
    },
    similarity: {
      type: Number, // 0-100, how closely this sentence matches
      required: true,
    },
  },
  { _id: false }
);

const submissionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    fileName: {
      type: String, // original filename, or "Pasted Text" if typed directly
      default: "Pasted Text",
    },
    originalText: {
      type: String,
      required: true,
    },
    overallScore: {
      type: Number, // overall similarity percentage (0-100)
      required: true,
    },
    matches: {
      type: [matchSchema],
      default: [],
    },
    // Which Document (if any) this submission became, once auto-added to corpus.
    resultingDocument: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Document",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Submission", submissionSchema);
