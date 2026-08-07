const dns = require("node:dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

require("dotenv").config();

console.log("MONGO_URI =", process.env.MONGO_URI);

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// Connect Database
connectDB();

const PORT = 5001;

// Home Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 Welcome to Shambhavi's Portfolio Backend",
  });
});

// Profile Routes
const profileRoutes = require("./routes/profileRoutes");
app.use("/api/profile", profileRoutes);
const projectRoutes = require("./routes/projectRoutes");
app.use("/api/profile", profileRoutes);
app.use("/api/projects", projectRoutes);
const skillRoutes = require("./routes/skillRoutes");
app.use("/api/skills", skillRoutes);
const certificateRoutes = require("./routes/certificateRoutes");
app.use("/api/certificates", certificateRoutes);
const contactRoutes = require("./routes/contactRoutes");

app.use("/api/contact", contactRoutes);
// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
const Profile = require("./models/Profile"); // or "./models/Profile" if you renamed it

app.get("/seed", async (req, res) => {
  try {
    await Profile.deleteMany();

    const profile = await Profile.create({
      name: "Shambhavi Gowda K R",
      role: "React Developer",
      college: "MIT Mysore",
      skills: [
        "React",
        "TypeScript",
        "Java",
        "Python",
        "AI",
        "MongoDB",
      ],
    });

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
app.get("/seed-projects", async (req, res) => {
  try {
    const Project = require("./models/Project");

    await Project.deleteMany();

    const projects = await Project.insertMany([
      {
        title: "Portfolio Website",
        description: "Modern MERN portfolio website.",
        technologies: [
          "React",
          "TypeScript",
          "Express",
          "MongoDB",
        ],
        github: "https://github.com/SHAMBHAVI-124/portfolio-august",
        live: "https://portfolio-august-topaz.vercel.app/",
        image: "",
      },
      {
        title: "Air Quality Analysis",
        description: "Python project for AQI prediction and visualization.",
        technologies: [
          "Python",
          "Pandas",
          "Matplotlib",
        ],
        github: "",
        live: "",
        image: "",
      },
    ]);

    res.json(projects);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
app.get("/seed-skills", async (req, res) => {
  try {
    const Skill = require("./models/Skill");

    await Skill.deleteMany();

    const skills = await Skill.insertMany([
      {
        name: "React",
        level: 90,
        category: "Frontend",
      },
      {
        name: "TypeScript",
        level: 85,
        category: "Frontend",
      },
      {
        name: "Java",
        level: 80,
        category: "Programming",
      },
      {
        name: "Python",
        level: 90,
        category: "Programming",
      },
      {
        name: "MongoDB",
        level: 75,
        category: "Database",
      },
      {
        name: "Express",
        level: 80,
        category: "Backend",
      },
    ]);

    res.json(skills);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
app.get("/seed-certificates", async (req, res) => {
  try {
    const Certificate = require("./models/Certificate");

    await Certificate.deleteMany();

    const certificates = await Certificate.insertMany([
      {
        title: "AWS Cloud Foundations",
        issuer: "Coursera",
        date: "2025",
        credential: "",
      },
      {
        title: "Cyber Security",
        issuer: "Coursera",
        date: "2025",
        credential: "",
      },
      {
        title: "Frontend Development with React",
        issuer: "Coursera",
        date: "2025",
        credential: "",
      },
      {
        title: "Introduction to JDBC",
        issuer: "Coursera",
        date: "2025",
        credential: "",
      },
    ]);

    res.json(certificates);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});