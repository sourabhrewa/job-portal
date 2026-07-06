import { useEffect, useState } from "react";
import { getMyJobs, deleteJob, getDashboardStats, } from "../services/jobService";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "../assets/RecruiterDashboard.css";

function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);

  const [stats, setStats] = useState({
    totalJobs: 0,
    totalApplicants: 0,
    totalInterviews: 0,
    acceptedCandidates: 0,
  });

  useEffect(() => {
    fetchJobs();
    fetchStats();

  }, []);

  const fetchJobs = async () => {
    try {
      const data = await getMyJobs();
      setJobs(data.jobs);
    } catch (error) {
      console.log(error);
    }
  };
  const fetchStats = async () => {
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) return;

    try {
      await deleteJob(id);

      toast.success("Job Deleted Successfully");

      fetchJobs();
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  };

  return (
    <div className="recruiter-page">

      <div className="container py-5">

        <div className="dashboard-header">

          <div>
            <h1>Recruiter Dashboard</h1>

            <p>
              Welcome,
              <strong>
                {" "}
                {localStorage.getItem("name")}
              </strong>
            </p>
          </div>

          <Link
            to="/create-job"
            className="btn create-job-btn"
          >
            <i className="bi bi-plus-circle me-2"></i>
            Create Job
          </Link>

        </div>

        {/* Dashboard Stats */}

        <div className="row mb-5">

          <div className="col-lg-3 col-md-6 mb-3">
            <div className="stats-box">
              <i className="bi bi-briefcase-fill fs-1 mb-2"></i>

              <h2>{stats.totalJobs}</h2>

              <p>Total Jobs</p>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 mb-3">
            <div className="stats-box blue">
              <i className="bi bi-people-fill fs-1 mb-2"></i>

              <h2>{stats.totalApplicants}</h2>

              <p>Applicants</p>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 mb-3">
            <div className="stats-box green">
              <i className="bi bi-calendar-check-fill fs-1 mb-2"></i>

              <h2>{stats.totalInterviews}</h2>

              <p>Interviews</p>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 mb-3">
            <div className="stats-box orange">
              <i className="bi bi-check-circle-fill fs-1 mb-2"></i>

              <h2>{stats.acceptedCandidates}</h2>

              <p>Accepted</p>
            </div>
          </div>

        </div>

        {jobs.length === 0 ? (

          <div className="text-center mt-5">

            <h3>No Jobs Posted Yet</h3>

          </div>

        ) : (

          <div className="row">

            {jobs.map((job) => (

              <div
                className="col-lg-4 col-md-6 mb-4"
                key={job._id}
              >

                <div className="recruiter-job-card">

                  <h4>{job.title}</h4>

                  <p>
                    <i className="bi bi-building"></i>

                    {job.company}
                  </p>

                  <p>
                    <i className="bi bi-geo-alt"></i>

                    {job.location}
                  </p>

                  <p>
                    <i className="bi bi-cash-stack"></i>

                    ₹{job.salary}
                  </p>

                  <div className="mt-4 d-grid gap-2">

                    <Link
                      to={`/edit-job/${job._id}`}
                      className="btn btn-primary"
                    >
                      Edit
                    </Link>

                    <button
                      className="btn btn-danger"
                      onClick={() =>
                        handleDelete(job._id)
                      }
                    >
                      Delete
                    </button>

                    <Link
                      to={`/applicants/${job._id}`}
                      className="btn btn-success"
                    >
                      View Applicants
                    </Link>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default RecruiterDashboard;