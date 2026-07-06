import { Link, useNavigate } from "react-router-dom";
import "../assets/Navbar.css";

function Navbar() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const name = localStorage.getItem("name");

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-custom">
      <div className="container">

        <Link className="navbar-brand logo" to="/">
          <i className="bi bi-briefcase-fill me-2"></i>
          Job Portal
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbar">
          <ul className="navbar-nav ms-auto align-items-center">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                <i className="bi bi-house-door-fill me-2"></i>
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/jobs">
                <i className="bi bi-search me-2"></i>
                Jobs
              </Link>
            </li>

           {token && role === "recruiter" && (
  <>
    <li className="nav-item">
      <Link className="nav-link" to="/create-job">
        <i className="bi bi-plus-circle-fill me-2"></i>
        Create Job
      </Link>
    </li>

    <li className="nav-item">
      <Link className="nav-link" to="/recruiter">
        <i className="bi bi-speedometer2 me-2"></i>
        Dashboard
      </Link>
    </li>

    <li className="nav-item">
      <Link className="nav-link" to="/profile">
        <i className="bi bi-person-fill me-2"></i>
        Profile
      </Link>
    </li>
  </>
)}

            {token && role === "jobseeker" && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/jobseeker">
                    <i className="bi bi-file-earmark-text-fill me-2"></i>
                    My Applications
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/profile">
                    <i className="bi bi-person-fill me-2"></i>
                    Profile
                  </Link>
                </li>
              </>
            )}

            {!token ? (
              <>
                <li className="nav-item">
                  <Link className="btn login-btn ms-3 text-white" to="/login">
                    <i className="bi bi-box-arrow-in-right me-2"></i>
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="btn register-btn ms-2 text-white" to="/register">
                    <i className="bi bi-person-plus-fill me-2"></i>
                    Register
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <span className="text-white fw-semibold mx-3">
                    <i className="bi bi-person-circle me-2"></i>
                    {name}
                  </span>
                </li>

                <li className="nav-item">
                  <button
                    className="btn logout-btn text-white"
                    onClick={handleLogout}
                  >
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Logout
                  </button>
                </li>
              </>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;