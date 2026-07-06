import { useEffect, useState } from "react";
import { getMyApplications } from "../services/applicationService";
import { getCandidateInterviews } from "../services/interviewService";
import "../assets/JobSeekerDashboard.css";

function JobSeekerDashboard() {
  const [applications, setApplications] = useState([]);
  const [interviews, setInterviews] = useState([]);

  useEffect(() => {
    fetchApplications();
    fetchInterviews();
  }, []);

  const fetchApplications = async () => {
    try {
      const data = await getMyApplications();
      setApplications(data.filter((item) => item.jobId));
    } catch (error) {
      console.log(error);
    }
  };

  const fetchInterviews = async () => {
    try {
      const data = await getCandidateInterviews();
      setInterviews(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="jobseeker-page">
      <div className="container py-5">

        <div className="dashboard-top">

          <div>
            <h1>My Applications</h1>

            <p>
              Welcome,
              <strong> {localStorage.getItem("name")}</strong>
            </p>
          </div>

          <div className="application-count">
            <h2>{applications.length}</h2>
            <span>Applications</span>
          </div>

        </div>

        {applications.length === 0 ? (

          <div className="text-center mt-5">
            <h3>No Applications Found</h3>
          </div>

        ) : (

          <div className="row">

            {applications.map((application) => (

              <div
                className="col-lg-4 col-md-6 mb-4"
                key={application._id}
              >

                <div className="application-card">

                  <div className="company-logo">
                    <i className="bi bi-building-fill"></i>
                  </div>

                  <h4>{application.jobId.title}</h4>

                  <h6>{application.jobId.company}</h6>

                  <p>
                    <i className="bi bi-geo-alt-fill me-2"></i>
                    {application.jobId.location}
                  </p>

                  <p>
                    <i className="bi bi-cash-stack me-2"></i>
                    ₹{application.jobId.salary}
                  </p>

                  <p>
                    <i className="bi bi-calendar-event me-2"></i>

                    Applied On{" "}
                    {new Date(
                      application.createdAt
                    ).toLocaleDateString()}
                  </p>

                  <span
                    className={`status-badge ${
                      application.status === "accepted"
                        ? "accepted"
                        : application.status === "rejected"
                        ? "rejected"
                        : "pending"
                    }`}
                  >
                    {application.status === "accepted"
                      ? "🟢 Accepted"
                      : application.status === "rejected"
                      ? "🔴 Rejected"
                      : "🟡 Pending"}
                  </span>

                </div>

              </div>

            ))}

          </div>

        )}

        <hr className="my-5" />

        <h2 className="mb-4 fw-bold">
          Upcoming Interviews
        </h2>

        {interviews.length === 0 ? (

          <div className="text-center">
            <h5>No Interview Scheduled</h5>
          </div>

        ) : (

          <div className="row">

            {interviews.map((interview) => (

              <div
                className="col-lg-4 col-md-6 mb-4"
                key={interview._id}
              >

                <div className="application-card">

                  <div className="company-logo">
                    <i className="bi bi-camera-video-fill"></i>
                  </div>

                  <h4>{interview.jobId.title}</h4>

                  <h6>{interview.jobId.company}</h6>

                  <p>
                    <strong>Date :</strong>{" "}
                    {interview.interviewDate}
                  </p>

                  <p>
                    <strong>Time :</strong>{" "}
                    {interview.interviewTime}
                  </p>

                  <p>
                    <strong>Mode :</strong>{" "}
                    {interview.mode}
                  </p>

                  {interview.mode === "Online" ? (

                    <p>
                      <strong>Meeting Link :</strong>

                      <br />

                      <a
                        href={interview.meetingLink}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Join Interview
                      </a>

                    </p>

                  ) : (

                    <p>
                      <strong>Location :</strong>

                      <br />

                      {interview.location}
                    </p>

                  )}

                  <p>
                    <strong>Message :</strong>

                    <br />

                    {interview.message}
                  </p>

                  <span className="status-badge accepted">
                    {interview.status}
                  </span>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>
    </div>
  );
}

export default JobSeekerDashboard;