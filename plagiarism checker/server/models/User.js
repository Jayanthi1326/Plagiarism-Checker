// models/User.js
// Represents a registered user - either a "student" or an "admin".
// Passwords are hashed with bcrypt before saving (see pre-save hook below).

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    role: {
      type: String,
      enum: ["student", "admin"], // only these two values allowed
      default: "student",
    },
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

// Hash the password automatically before saving, but only if it changed.
// This means we NEVER store plain-text passwords.
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Instance method to compare a plain-text password (from login form)
// against the hashed password stored in the DB.
userSchema.methods.comparePassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
