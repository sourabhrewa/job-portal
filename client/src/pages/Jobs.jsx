import { useEffect, useState } from "react";
import { getAllJobs } from "../services/jobService";
import { Link } from "react-router-dom";
import "../assets/Jobs.css";

function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const data = await getAllJobs();
      setJobs(data.jobs);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="jobs-page">

      <div className="container py-5">

        <div className="mb-5 text-center">
          <h1 className="jobs-heading">Find Your Dream Job</h1>
          <p className="jobs-subheading">
            Explore opportunities from top companies across India.
          </p>
        </div>

        <div className="row">

          {jobs.map((job) => (

            <div className="col-lg-4 col-md-6 mb-4" key={job._id}>

              <div className="job-card">

                <div className="company-icon">
                  <i className="bi bi-building-fill"></i>
                </div>

                <h4>{job.title}</h4>

                <p className="company">
                  {job.company}
                </p>

                <div className="job-info">

                  <span>
                    <i className="bi bi-geo-alt-fill"></i>
                    {job.location}
                  </span>

                  <span>
                    <i className="bi bi-cash-stack"></i>
                    ₹{job.salary}
                  </span>

                </div>

                <div className="badge-box">

                  <span className="job-type">
                    {job.jobType}
                  </span>

                </div>

                <Link
                  to={`/jobs/${job._id}`}
                  className="btn details-btn w-100 mt-4"
                >
                  View Details
                </Link>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Jobs;