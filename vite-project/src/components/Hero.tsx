import { TypeAnimation } from "react-type-animation";
import heroImage from "../assets/hero.png";

type HeroProps = {
  name: string;
};

function Hero({ name }: HeroProps) {
  return (
    <div className="hero" id="home">
      <div className="hero-image">
        <img src={heroImage} alt="Profile" />
      </div>

      <div className="hero-text">
        <h1>Hello, I'm {name} 👋</h1>

        <TypeAnimation
          sequence={[
            "Computer Science Engineering Student",
            2000,
            "React Developer",
            2000,
            "AI Enthusiast",
            2000,
            "Frontend Developer",
            2000,
          ]}
          wrapper="h2"
          speed={50}
          repeat={Infinity}
        />

        <p>
          Passionate about Web Development, React and Artificial Intelligence.
        </p>

        <div className="hero-buttons">
  <a href="/resume.pdf" download>
    <button>Download Resume</button>
  </a>

  <a href="#contact">
    <button>Contact Me</button>
  </a>
</div>

      

        <div className="social-icons">
  <a
    href="https://github.com/SHAMBHAVI-124"
    target="_blank"
    rel="noopener noreferrer"
  >
    🐙 GitHub
  </a>

  <a
    href="https://www.linkedin.com/in/shambhavi-gowda-k-r-aa62712b7"
    target="_blank"
    rel="noopener noreferrer"
  >
    💼 LinkedIn
  </a>

  <a href="mailto:shambhavigowdakr35@gmail.com">
    ✉️ Email
  </a>
</div>

      </div>
    </div>
  );
}

export default Hero;