import "./../styles/Navbar.css";

import {
 FaGithub,
 FaLinkedin,
 FaCode
} from "react-icons/fa";

function Navbar(){

return(

<nav className="navbar navbar-expand-lg fixed-top custom-navbar">

<div className="container">

<a
className="navbar-brand"
href="#home">

Vaishnavi Tella

</a>

<button
className="navbar-toggler"
data-bs-toggle="collapse"
data-bs-target="#nav">

<span className="navbar-toggler-icon"></span>

</button>

<div
className="collapse navbar-collapse"
id="nav">

<ul className="navbar-nav ms-auto">

<li><a href="#home">Home</a></li>

<li><a href="#about">About</a></li>

<li><a href="#education">Education</a></li>

<li><a href="#skills">Skills</a></li>

<li><a href="#projects">Projects</a></li>

<li><a href="#contact">Contact</a></li>

</ul>

<div className="social">

<a
href="https://github.com/vaishuu1708">

<FaGithub/>

</a>

<a
href="https://www.linkedin.com/in/vaishnavi-tella-b49a50422/">

<FaLinkedin/>

</a>

<a
href="https://leetcode.com/u/piNHFWtbLi/">

<FaCode/>

</a>

</div>

</div>

</div>

</nav>

)

}

export default Navbar;