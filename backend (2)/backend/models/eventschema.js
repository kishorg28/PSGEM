// models/Event.js
const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  Eventname: { type: String, required: true },
  Club: { type: String, required: true },
  description: { type: String, required: true },
  profileImg: { type: String, required: false },  // Image URL
  prize: { type: Number, required: true },
  location: { type: String, required: true },
  date: { type: Date, required: true },
  register: { type: String, required: true }  ,// Registration link
  approved: { type: String, require: false, default: "false" }
});

const Event = mongoose.model('Event', EventSchema, "Events");
module.exports = Event;
