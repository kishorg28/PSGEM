const mongoose = require('mongoose');
const Lab = new mongoose.Schema({
  lab: { type: String, required: true },
  incharge: { type: String, required: true },
  email: { type: String, required: true }, // Changed from Name to name
});
const Labs= mongoose.model("lab1", Lab, "labs")
module.exports = Labs;