import "./../styles/Contact.css";
import {
  FaPhone,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaCode
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="contact">

      <div className="container">

        <h2 className="section-title">
          Contact Me
        </h2>

        <div className="row">

          <div className="col-lg-6">

            <div className="contact-card">

              <h3>Let's Connect 👋</h3>

              <p>
                Feel free to contact me for internships,
                projects or collaborations.
              </p>

              <p>
                <FaPhone /> +91 9063088974
              </p>

              <p>
                <FaEnvelope /> vu.241fa04867@gmail.com
              </p>

              <div className="social-links">

                <a href="https://github.com/vaishuu1708">
                  <FaGithub />
                </a>

                <a href="https://www.linkedin.com/in/vaishnavi-tella-b49a50422/">
                  <FaLinkedin />
                </a>

                <a href="https://leetcode.com/u/piNHFWtbLi/">
                  <FaCode />
                </a>

              </div>

            </div>

          </div>

          <div className="col-lg-6">

            <form>

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Your Name"
              />

              <input
                type="email"
                className="form-control mb-3"
                placeholder="Email"
              />

              <textarea
                rows="6"
                className="form-control mb-3"
                placeholder="Message"
              ></textarea>

              <button className="btn btn-primary">

                Send Message

              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;