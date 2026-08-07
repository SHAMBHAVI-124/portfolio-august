const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  issuer: {
    type: String,
    required: true,
  },
  date: String,
  image: String,
  credential: String,
});

module.exports =
  mongoose.models.Certificate ||
  mongoose.model("Certificate", certificateSchema);