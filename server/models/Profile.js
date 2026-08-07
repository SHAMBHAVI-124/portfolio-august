const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },
  college: {
    type: String,
    required: true,
  },
  skills: [
    {
      type: String,
    },
  ],
});

module.exports =
  mongoose.models.Profile ||
  mongoose.model("Profile", profileSchema);