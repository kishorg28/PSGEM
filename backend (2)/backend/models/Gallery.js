const mongoose = require('mongoose');

const Gallery = new mongoose.Schema({
  img: { type: String, required: false }
});

const Gal = mongoose.model('Gal',Gallery, "Gallery");
module.exports = Gal;