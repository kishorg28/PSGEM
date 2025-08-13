const mongoose = require('mongoose');
const Clubreg = new mongoose.Schema({
  Email: { type: String, required: true },
  password: { type: String, required: true },
  name: { type: String, required: true }, // Changed from Name to name
});
const Clubuser= mongoose.model("clubUser1", Clubreg, "ClubSignup")
module.exports = Clubuser;
