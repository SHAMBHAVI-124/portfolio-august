import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <h3>Shambhavi K.R</h3>

      <p>Computer Science Engineering Student</p>

      <div className="footer-links">
        <a href="https://github.com/SHAMBHAVI-124" target="_blank">
          GitHub
        </a>

        <a href="https://www.linkedin.com/" target="_blank">
          LinkedIn
        </a>

        <a href="mailto:shambhavi@email.com">
          Email
        </a>
      </div>

      <p className="copyright">
        © 2026 Shambhavi K.R. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;