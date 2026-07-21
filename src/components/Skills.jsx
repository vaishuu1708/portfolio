import "./../styles/Skills.css";

import{

FaPython,
FaReact,
FaNodeJs,
FaDatabase,
FaGitAlt

}

from

"react-icons/fa";

function Skills(){

return(

<section
id="skills"
className="skills">

<div className="container">

<h2 className="section-title">

Technical Skills

</h2>

<div className="row">

<div className="col-md-4">

<div className="skill-card">

<FaPython/>

<h4>Python</h4>

</div>

</div>

<div className="col-md-4">

<div className="skill-card">

<FaReact/>

<h4>React.js</h4>

</div>

</div>

<div className="col-md-4">

<div className="skill-card">

<FaNodeJs/>

<h4>Node.js</h4>

</div>

</div>

<div className="col-md-4">

<div className="skill-card">

<FaDatabase/>

<h4>MySQL</h4>

</div>

</div>

<div className="col-md-4">

<div className="skill-card">

<FaGitAlt/>

<h4>Git & GitHub</h4>

</div>

</div>

<div className="col-md-4">

<div className="skill-card">

<h4>

Data Structures

</h4>

</div>

</div>

<div className="col-md-4">

<div className="skill-card">

<h4>

DBMS

</h4>

</div>

</div>

<div className="col-md-4">

<div className="skill-card">

<h4>

Operating Systems

</h4>

</div>

</div>

<div className="col-md-4">

<div className="skill-card">

<h4>

OOP

</h4>

</div>

</div>

</div>

</div>

</section>

)

}

export default Skills;