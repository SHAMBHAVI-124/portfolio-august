type HeroProps = {
  name: string;
};

import heroImage from "../assets/hero.png";

function Hero({ name }: HeroProps) {
  return (
    <div className="hero">

  <div className="hero-image">
    <img src={heroImage} alt="Profile" />
  </div>

  <div className="hero-text">
    <h1>Hello, I'm {name} 👋</h1>

    <h2>Computer Science Engineering Student</h2>

    <p>
      Passionate about Web Development,
      React and Artificial Intelligence.
    </p>

    <button>Download Resume</button>

    <button>Contact Me</button>

  </div>

</div>
  );
}

export default Hero;