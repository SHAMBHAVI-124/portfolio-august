import "../styles/About.css";
import { motion } from "framer-motion";

function About() {
  return (
    <motion.section
      className="about"
      id="about"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2>About Me</h2>

      <p>
        I'm a Computer Science Engineering student from MIT Mysore who loves
        building modern websites, learning React, and exploring Artificial
        Intelligence.
      </p>

      <p>
        I'm continuously improving my development skills by building real-world
        projects.
      </p>

      <p>
        I enjoy learning new technologies and building projects that improve my
        skills every day.
      </p>
    </motion.section>
  );
}

export default About;