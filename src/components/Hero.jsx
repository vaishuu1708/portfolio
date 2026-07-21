import "./../styles/Hero.css";
import profile from "../assets/profile.jpeg";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope
} from "react-icons/fa";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Side */}
          <div
            className="col-lg-6"
            data-aos="fade-right"
            data-aos-duration="1200"
          >
            <h4>Hello, I'm</h4>

            <h1>Vaishnavi Tella</h1>

            <h2>
              Computer Science Engineering Student
            </h2>

            <p>
              Computer Science undergraduate passionate about
              <strong> Full Stack Web Development </strong>
              and
              <strong> Machine Learning</strong>.
              <br /><br />
              Skilled in <b>Python</b>, <b>React.js</b>,
              <b> Node.js</b>, <b>Express.js</b> and
              <b> MySQL</b>.
            </p>

            <div className="buttons">

              <a
                href="/resume.pdf"
                download
                className="btn btn-primary"
              >
                Download Resume
              </a>

              <a
                href="#contact"
                className="btn btn-outline-light"
              >
                Contact Me
              </a>

            </div>

            <div className="icons">

              <a href="mailto:vu.241fa04867@gmail.com">
                <FaEnvelope />
              </a>

              <a href="https://github.com/vaishuu1708" target="_blank" rel="noreferrer">
                <FaGithub />
              </a>

              <a href="https://www.linkedin.com/in/vaishnavi-tella-b49a50422/" target="_blank" rel="noreferrer">
                <FaLinkedin />
              </a>

            </div>

          </div>

          {/* Right Side */}
          <div
            className="col-lg-6 text-center"
            data-aos="zoom-in"
            data-aos-duration="1500"
          >
            <img
              src={profile}
              alt="Vaishnavi Tella"
              className="profile"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;