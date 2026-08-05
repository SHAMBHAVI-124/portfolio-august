import "../styles/Contact.css";

function Contact() {
  return (
    <section className="contact">
      <h2>Contact Me</h2>

      <p>
        📧 Email:
        <a href="mailto:shambhavi@email.com">
          shambhavi@email.com
        </a>
      </p>

      <p>
        📞 Phone:
        <a href="tel:+919999999999">
          +91 99999 99999
        </a>
      </p>

      <p>
        📍 Mysore, Karnataka
      </p>

      <button>Send Message</button>
    </section>
  );
}

export default Contact;