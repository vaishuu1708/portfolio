import "./../styles/About.css";
import { FaLaptopCode, FaGraduationCap, FaLightbulb } from "react-icons/fa";

function About() {
  return (
    <section id="about" className="about">

      <div className="container">

        <h2 className="section-title">About Me</h2>

        <p className="about-text">
          I am a Computer Science and Engineering undergraduate at
          <b> Vignan's Foundation for Science, Technology and Research</b>.
          I enjoy building scalable web applications using the MERN Stack and
          solving real-world problems through programming and software development.
          I am passionate about learning new technologies and continuously improving my skills.
        </p>

        <div className="row mt-5">

          <div className="col-md-4">

            <div className="about-card">

              <FaLaptopCode className="about-icon"/>

              <h4>Full Stack Development</h4>

              <p>
                MERN Stack Developer with hands-on project experience.
              </p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="about-card">

              <FaGraduationCap className="about-icon"/>

              <h4>Education</h4>

              <p>
                B.Tech CSE<br/>
                CGPA : 7.0
              </p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="about-card">

              <FaLightbulb className="about-icon"/>

              <h4>Interests</h4>

              <p>
                Web Development<br/>
                Machine Learning<br/>
                Problem Solving
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;