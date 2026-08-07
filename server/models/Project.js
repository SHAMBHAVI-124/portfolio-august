const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  technologies: [String],
  github: String,
  live: String,
  image: String,
});

module.exports =
  mongoose.models.Project ||
  mongoose.model("Project", projectSchema);