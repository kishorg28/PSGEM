const mongoose = require('mongoose');

const Caroschema = new mongoose.Schema({
  img: { type: String, required: false }
});

const carosel = mongoose.model('carosel',Caroschema, "HomeCrousal");
module.exports = carosel;