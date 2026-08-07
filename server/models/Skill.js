const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  level: {
    type: Number,
    default: 80,
  },
  category: {
    type: String,
    default: "Frontend",
  },
});

module.exports =
  mongoose.models.Skill ||
  mongoose.model("Skill", skillSchema);