import { Link } from "react-router-dom";
import "../assets/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <div className="row">

          {/* Logo */}

          <div className="col-lg-4 mb-4">

            <h3 className="footer-logo">
              💼 Job Portal
            </h3>

            <p>
              Find your dream job and connect with top recruiters across India.
            </p>

          </div>

          {/* Quick Links */}

          <div className="col-lg-2 col-md-4 mb-4">

            <h5>Quick Links</h5>

            <ul>

              <li><Link to="/">Home</Link></li>

              <li><Link to="/jobs">Jobs</Link></li>

              <li><Link to="/login">Login</Link></li>

              <li><Link to="/register">Register</Link></li>

            </ul>

          </div>

          {/* Services */}

          <div className="col-lg-3 col-md-4 mb-4">

            <h5>Services</h5>

            <ul>

              <li>Job Search</li>

              <li>Post Jobs</li>

              <li>Recruiters</li>

              <li>Career Support</li>

            </ul>

          </div>

          {/* Contact */}

          <div className="col-lg-3 col-md-4 mb-4">

            <h5>Contact</h5>

            <p>
              <i className="bi bi-envelope-fill me-2"></i>

              support@jobportal.com
            </p>

            <p>
              <i className="bi bi-telephone-fill me-2"></i>

              +91 9876543210
            </p>

            <div className="social-icons">

              <i className="bi bi-facebook"></i>

              <i className="bi bi-linkedin"></i>

              <i className="bi bi-twitter-x"></i>

              <i className="bi bi-instagram"></i>

            </div>

          </div>

        </div>

        <hr />

        <p className="copyright">
          © {new Date().getFullYear()} Job Portal. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;