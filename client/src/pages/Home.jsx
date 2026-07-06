import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllJobs } from "../services/jobService";
import "../assets/home.css";

function Home() {
  const role = localStorage.getItem("role");

  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const data = await getAllJobs();
      setJobs(data.slice(0, 3));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="home-page">

      {/* Hero */}
      <section className="container py-5">

        <div className="search-section">

          <h1 className="search-title">
            Find Your <span>Dream Job</span>
          </h1>

          <p className="search-subtitle">
            Search thousands of jobs from top companies across India.
          </p>

          <div className="row g-3">

            <div className="col-md-5">
              <input
                type="text"
                className="form-control"
                placeholder="Job Title"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>

            <div className="col-md-5">
              <input
                type="text"
                className="form-control"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <div className="col-md-2">
              <Link to="/jobs">
                <button className="search-btn">
                  <i className="bi bi-search me-2"></i>
                  Search
                </button>
              </Link>
            </div>

          </div>

          {role === "recruiter" && (
            <div className="mt-4">
              <Link
                to="/create-job"
                className="btn btn-outline-primary"
              >
                <i className="bi bi-plus-circle me-2"></i>
                Post a Job
              </Link>
            </div>
          )}

        </div>

      </section>

      {/* Companies */}

      <section className="container py-4">

        <h2 className="section-title">
          Popular Companies
        </h2>

        <div className="row g-4">

          {[
            "Google",
            "Microsoft",
            "Amazon",
            "Infosys",
            "TCS",
            "Wipro",
          ].map((company) => (

            <div className="col-md-4 col-lg-2" key={company}>

              <div className="company-card">

                <i className="bi bi-building"></i>

                <h5 className="mt-3">
                  {company}
                </h5>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Latest Jobs */}

      <section className="container py-5">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h2 className="section-title">
            Latest Jobs
          </h2>

          <Link
            to="/jobs"
            className="text-decoration-none fw-bold"
          >
            View All →
          </Link>

        </div>

        {jobs.length === 0 ? (

          <h4 className="text-center text-muted">
            No Jobs Available
          </h4>

        ) : (

          <div className="row g-4">

            {jobs.map((job) => (

              <div className="col-md-4" key={job._id}>

                <div className="latest-job-card">

                  <h4>{job.title}</h4>

                  <p>
                    <i className="bi bi-building"></i>
                    {" "}
                    {job.company}
                  </p>

                  <p>
                    <i className="bi bi-geo-alt"></i>
                    {" "}
                    {job.location}
                  </p>

                  <p>
                    <i className="bi bi-currency-rupee"></i>
                    ₹{job.salary}
                  </p>

                  <Link
                    to={`/jobs/${job._id}`}
                    className="btn btn-primary w-100"
                  >
                    View Details
                  </Link>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}

export default Home;