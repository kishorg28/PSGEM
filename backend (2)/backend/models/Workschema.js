// models/Work.js
const mongoose = require('mongoose');

const WorkSchema = new mongoose.Schema({
  Workshopname: { type: String, required: true },
  Club: { type: String, required: true },
  description: { type: String, required: true },
  posterImg: { type: String, required: false }, // URL for workshop poster image
  Guests: { type: [String], required: true }, // Array of guest speakers
  location: { type: String, required: true },
  date: { type: Date, required: true },
  register: { type: String, required: true }, // URL or link for registration
  approved: { type: String, require: false, default: "false" }
});

const Workshop = mongoose.model('Workshop', WorkSchema, "WorkShops");

module.exports = Workshop;
