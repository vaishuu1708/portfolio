import "./../styles/Certifications.css";
import { FaCertificate } from "react-icons/fa";

function Certifications() {

return(

<section
className="certifications">

<div className="container">

<h2 className="section-title">

Certifications

</h2>

<div className="row">

<div className="col-md-6">

<div className="certificate-card">

<FaCertificate/>

<h4>

Cisco Networking Academy

</h4>

<p>

2025 - 2026

</p>

</div>

</div>

<div className="col-md-6">

<div className="certificate-card">

<FaCertificate/>

<h4>

Linguaskills Business

</h4>

<p>

Cambridge University

</p>

</div>

</div>

</div>

</div>

</section>

)

}

export default Certifications;