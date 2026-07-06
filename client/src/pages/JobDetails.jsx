import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getJobById, applyJob } from "../services/jobService";
import { toast } from "react-toastify";

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);

  const [resume, setResume] = useState(null);

  const [coverLetter, setCoverLetter] = useState("");

  useEffect(() => {
    fetchJob();
  }, []);

  const fetchJob = async () => {
    try {
      const data = await getJobById(id);
      setJob(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleApply = async () => {
    try {
      if (!resume) {
        return toast.error("Please upload your resume");
      }

      const formData = new FormData();

      formData.append("resume", resume);
      formData.append("coverLetter", coverLetter);

      const response = await applyJob(id, formData);

      toast.success(response.message);

      setResume(null);
      setCoverLetter("");

      document.getElementById("resume").value = "";
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  };

  if (!job) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="container py-5">

      <div className="card shadow-lg p-4">

        <h2>{job.title}</h2>

        <hr />

        <p>
          <b>Company:</b> {job.company}
        </p>

        <p>
          <b>Location:</b> {job.location}
        </p>

        <p>
          <b>Salary:</b> ₹{job.salary}
        </p>

        <p>
          <b>Job Type:</b> {job.jobType}
        </p>

        <p>
          <b>Description:</b>
        </p>

        <p>{job.description}</p>

        <hr />

        <h4>Apply for this Job</h4>

        <div className="mb-3">

          <label className="form-label">
            Upload Resume (PDF)
          </label>

          <input
            id="resume"
            type="file"
            accept=".pdf"
            className="form-control"
            onChange={(e) =>
              setResume(e.target.files[0])
            }
          />

        </div>

        <div className="mb-3">

          <label className="form-label">
            Cover Letter
          </label>

          <textarea
            rows="5"
            className="form-control"
            placeholder="Write your cover letter..."
            value={coverLetter}
            onChange={(e) =>
              setCoverLetter(e.target.value)
            }
          ></textarea>

        </div>

        <button
          className="btn btn-primary btn-lg"
          onClick={handleApply}
        >
          Apply Now
        </button>

      </div>

    </div>
  );
}

export default JobDetails;