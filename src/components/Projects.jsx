import "./../styles/Projects.css";
import { FaReact, FaNodeJs, FaDatabase } from "react-icons/fa";

function Projects() {
  return (
    <section id="projects" className="projects">

      <div className="container">

        <h2 className="section-title">
          Projects
        </h2>

        <div className="row">

          <div className="col-lg-6">

            <div className="project-card">

              <h3>Smart Parent Portal</h3>

              <span className="badge bg-primary mb-3">
                MERN Stack
              </span>

              <p>
                Developed a full-stack web application for parents,
                teachers and administrators.
              </p>

              <ul>

                <li>Authentication</li>

                <li>Role Based Access</li>

                <li>Attendance Management</li>

                <li>Notifications</li>

              </ul>

              <div className="tech">

                <FaReact />

                <FaNodeJs />

                <FaDatabase />

              </div>

            </div>

          </div>

          <div className="col-lg-6">

            <div className="project-card">

              <h3>Online Internship Portal</h3>

              <span className="badge bg-success mb-3">
                MERN Stack
              </span>

              <p>
                Internship management portal for students and administrators.
              </p>

              <ul>

                <li>Student Login</li>

                <li>Application Tracking</li>

                <li>Admin Dashboard</li>

                <li>Internship Search</li>

              </ul>

              <div className="tech">

                <FaReact />

                <FaNodeJs />

                <FaDatabase />

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Projects;