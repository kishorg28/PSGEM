const mongoose = require('mongoose');

const Recruitmentschema = new mongoose.Schema({
  club: { type: String, required: true },
  poster: { type: String, required: true },
  link: { type: String, required: true } // URL or link for registration
});
const Recruit = mongoose.model('Rec', Recruitmentschema,"Recruitment");
module.exports = Recruit;