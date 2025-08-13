// models/Guest.js
const mongoose = require('mongoose');

const GuestSchema = new mongoose.Schema({
  Eventname: { type: String, required: true },
  Club: { type: String, required: true },
  description: { type: String, required: true },
  profileImg: { type: String, required: true },
  Speakers: { type: [String], required: true }, // Array of speakers
  location: { type: String, required: true },
  date: { type: Date, required: true },
  register: { type: String, required: true }, // URL or link for registration
  approved: { type: String, require: false, default: "false" }
});

const Guest = mongoose.model('Guest', GuestSchema,"GuestLectures");

module.exports = Guest;
