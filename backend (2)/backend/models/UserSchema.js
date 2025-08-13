// models/User.js
const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  email: { type: String, required: true },
  password: { type: String, required: true },
  department: { type: String, required: true },
  id: { type: String, required: true, unique: true },
  Name: { type: String, required: true }, // Changed from Name to name
});
const User= mongoose.model("User1", UserSchema, "Users")
module.exports = User;
