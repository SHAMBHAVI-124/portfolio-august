import emailjs from "@emailjs/browser";
import { useRef } from "react";
import "../styles/Contact.css";

function Contact() {
  const form = useRef<HTMLFormElement>(null);

const sendEmail = (e: React.FormEvent) => {
  e.preventDefault();

  if (!form.current) return;

  emailjs
    .sendForm(
      "service_98vjlrg",
      "template_pvw1upq",
      form.current,
      "o5ngJEwbMFBaaisD8"
    )
    .then(
      () => {
        alert("Message sent successfully!");
        form.current?.reset();
      },
      (error) => {
        console.log(error);
        alert("Failed to send message.");
      }
    );
};
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>

      <p>
        Feel free to reach out if you'd like to collaborate or have any
        questions.
      </p>

      <form
  ref={form}
  onSubmit={sendEmail}
  className="contact-form"
>
       <input
  type="text"
  name="from_name"
  placeholder="Your Name"
  required
/>

        <input
  type="email"
  name="from_email"
  placeholder="Your Email"
  required
/>

       <textarea
  name="message"
  rows={6}
  placeholder="Your Message"
  required
></textarea>

        <button type="submit">
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;