const mongoose = require('mongoose');

const WingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  head: { type: String, required: true },
  members: { type: Number, required: true },
  description: { type: String, required: true },
  wingImg: { type: String, required: false },
});

const SecretarySchema = new mongoose.Schema({
  name: { type: String, required: true },
  contact: { type: String, required: true },
  rollno: { type: String, required: true },
  department: { type: String, required: true },
  img: { type: String, required: true }
});

const ClubSchema = new mongoose.Schema({
  
  name: { type: String, required: true },
  description: { type: String, required: true },
  backgroundImg: { type: String, required: true },
  profileImg: { type: String, required: true },
  Secretary: { type: SecretarySchema, required: true },
  JointSecretary: { type: SecretarySchema, required: true },
  members: { type: Number, required: true },
  eventsHosted: { type: Number, required: false },
  wing: {
    type: [WingSchema],
    required: true,
    validate: {
      validator: function(value) {
        return value.length === this.wingcount;
      },
      message: props => `The number of wings (${props.value.length}) does not match the wingcount (${props.instance.wingcount}).`
    }
  },
  wingcount:{type:Number,required:true},
  gallery: { type: [String], required: false }
});

// Create the Club model
const Club = mongoose.model('Club', ClubSchema, "Clubs");

module.exports = Club;
