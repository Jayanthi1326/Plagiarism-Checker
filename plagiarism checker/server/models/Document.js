// models/Document.js
// Represents a single document in the "corpus" - the pool of text that
// new submissions get compared against. Documents get added either by:
//   1) An admin manually uploading reference material, OR
//   2) A student's submission automatically joining the corpus after being checked
//      (see Step 6/checkController - submissions auto-save as Documents).

const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String, // full plain-text content, extracted from .txt/.docx/.pdf
      required: true,
    },
    // Sentences are pre-split and stored so we don't have to re-split
    // the content every time we run a comparison. Populated when the
    // document is created (see utils/textUtils.js in a later step).
    sentences: {
      type: [String],
      default: [],
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Distinguishes "real" reference documents from ones that were
    // auto-created from a student submission. Useful for the admin panel.
    source: {
      type: String,
      enum: ["manual_upload", "submission"],
      default: "manual_upload",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Document", documentSchema);
