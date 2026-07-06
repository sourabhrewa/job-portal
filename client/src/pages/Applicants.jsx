import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getApplicantsByJob,
  updateApplicationStatus,
} from "../services/applicationService";
import { toast } from "react-toastify";
import "../assets/Applicants.css";
import { scheduleInterview } from "../services/interviewService";

function Applicants() {
  const { id } = useParams();

  const [applications, setApplications] = useState([]);

  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const [interviewData, setInterviewData] = useState({
    interviewDate: "",
    interviewTime: "",
    mode: "Online",
    meetingLink: "",
    location: "",
    message: "",
  });

  useEffect(() => {
    fetchApplicants();
  }, []);

  const fetchApplicants = async () => {
    try {
      const data = await getApplicantsByJob(id);
      setApplications(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleStatus = async (applicationId, status) => {
    try {
      const response = await updateApplicationStatus(
        applicationId,
        status
      );

      toast.success(response.message);

      fetchApplicants();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  const handleInterviewChange = (e) => {
    setInterviewData({
      ...interviewData,
      [e.target.name]: e.target.value,
    });
  };

  const handleScheduleInterview = async () => {
    try {
      const response = await scheduleInterview({
        candidateId: selectedCandidate.userId._id,
        jobId: selectedCandidate.jobId._id,
        ...interviewData,
      });

      toast.success(response.message);

      setInterviewData({
        interviewDate: "",
        interviewTime: "",
        mode: "Online",
        meetingLink: "",
        location: "",
        message: "",
      });

      const modalElement = document.getElementById("interviewModal");

      if (window.bootstrap && modalElement) {
        const modal = window.bootstrap.Modal.getInstance(modalElement);

        if (modal) {
          modal.hide();
        }
      }
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message || error.message
      );
    }
  };

  return (
    <div className="applicants-page">
      <div className="container py-5">

        <h2 className="mb-4 fw-bold">
          Applicants
        </h2>

        {applications.length === 0 ? (
          <h4>No Applicants Yet</h4>
        ) : (
          <div className="row">

            {applications.map((application) => (

              <div
                className="col-lg-6 mb-4"
                key={application._id}
              >

                <div className="applicant-card">

                  <div className="d-flex justify-content-between align-items-center">

                    <div>

                      <h4>{application.userId.name}</h4>

                      <p className="mb-1">
                        {application.userId.email}
                      </p>

                    </div>

                    <span
                      className={`status-badge ${application.status === "accepted"
                        ? "accepted"
                        : application.status === "rejected"
                          ? "rejected"
                          : "pending"
                        }`}
                    >
                      {application.status}
                    </span>

                  </div>

                  <hr />

                  <p>
                    <b>Job</b>
                    <br />
                    {application.jobId.title}
                  </p>

                  <p>
                    <b>Cover Letter</b>
                    <br />
                    {application.coverLetter || "No Cover Letter"}
                  </p>

                  <div className="d-flex flex-wrap gap-2 mt-3">

                    <a
                      href={`http://localhost:5000/uploads/${application.resume}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary"
                    >
                      View Resume
                    </a>

                    <a
                      href={`http://localhost:5000/uploads/${application.resume}`}
                      download
                      className="btn btn-success"
                    >
                      Download
                    </a>

                    <button
                      className="btn btn-outline-success"
                      onClick={() =>
                        handleStatus(
                          application._id,
                          "accepted"
                        )
                      }
                    >
                      Accept
                    </button>

                    <button
                      className="btn btn-outline-danger"
                      onClick={() =>
                        handleStatus(
                          application._id,
                          "rejected"
                        )
                      }
                    >
                      Reject
                    </button>

                    <button
                      className="btn btn-warning text-white"
                      data-bs-toggle="modal"
                      data-bs-target="#interviewModal"
                      onClick={() =>
                        setSelectedCandidate(application)
                      }
                    >
                      Schedule Interview
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>



      {/* Schedule Interview Modal */}
      <div
        className="modal fade"
        id="interviewModal"
        tabIndex="-1"
        aria-labelledby="interviewModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">

            <div className="modal-header">
              <h5
                className="modal-title"
                id="interviewModalLabel"
              >
                Schedule Interview
              </h5>

              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">

              {selectedCandidate && (

                <>

                  <div className="alert alert-info">

                    <strong>Candidate :</strong>{" "}
                    {selectedCandidate.userId.name}

                    <br />

                    <strong>Job :</strong>{" "}
                    {selectedCandidate.jobId.title}

                  </div>

                  <div className="row">

                    <div className="col-md-6 mb-3">

                      <label className="form-label">
                        Interview Date
                      </label>

                      <input
                        type="date"
                        className="form-control"
                        name="interviewDate"
                        value={interviewData.interviewDate}
                        onChange={handleInterviewChange}
                      />

                    </div>

                    <div className="col-md-6 mb-3">

                      <label className="form-label">
                        Interview Time
                      </label>

                      <input
                        type="time"
                        className="form-control"
                        name="interviewTime"
                        value={interviewData.interviewTime}
                        onChange={handleInterviewChange}
                      />

                    </div>

                    <div className="col-md-6 mb-3">

                      <label className="form-label">
                        Interview Mode
                      </label>

                      <select
                        className="form-select"
                        name="mode"
                        value={interviewData.mode}
                        onChange={handleInterviewChange}
                      >
                        <option value="Online">
                          Online
                        </option>

                        <option value="Offline">
                          Offline
                        </option>

                      </select>

                    </div>

                    {interviewData.mode === "Online" ? (

                      <div className="col-md-6 mb-3">

                        <label className="form-label">
                          Meeting Link
                        </label>

                        <input
                          className="form-control"
                          name="meetingLink"
                          placeholder="https://meet.google.com/..."
                          value={interviewData.meetingLink}
                          onChange={handleInterviewChange}
                        />

                      </div>

                    ) : (

                      <div className="col-md-6 mb-3">

                        <label className="form-label">
                          Office Location
                        </label>

                        <input
                          className="form-control"
                          name="location"
                          placeholder="Office Address"
                          value={interviewData.location}
                          onChange={handleInterviewChange}
                        />

                      </div>

                    )}

                    <div className="col-12 mb-3">

                      <label className="form-label">
                        Message
                      </label>

                      <textarea
                        rows="4"
                        className="form-control"
                        name="message"
                        placeholder="Write interview instructions..."
                        value={interviewData.message}
                        onChange={handleInterviewChange}
                      ></textarea>

                    </div>

                  </div>

                </>

              )}

            </div>

            <div className="modal-footer">

              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleScheduleInterview}
              >
                Schedule Interview
              </button>

            </div>

          </div>
        </div>
      </div>
    </div>

  );
}

export default Applicants;