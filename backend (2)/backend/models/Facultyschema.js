const mongoose = require('mongoose');
const Facultyschema = new mongoose.Schema({
  Email: { type: String, required: true },
  password: { type: String, required: true },
  department: { type: String, required: true },
  phno: { type: String, required: true },
  name: { type: String, required: true }, // Changed from Name to name
});
const Fac= mongoose.model("Fac", Facultyschema, "Staff")
module.exports = Fac;