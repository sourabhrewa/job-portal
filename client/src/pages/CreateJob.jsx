import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createJob } from "../services/jobService";
import { toast } from "react-toastify";
import "../assets/CreateJob.css";

function CreateJob() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    description: "",
    jobType: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createJob(formData);

      toast.success("Job Created Successfully");

      navigate("/recruiter");
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  };

  return (
    <div className="create-job-page">
      <div className="container py-5">

        <div className="create-job-card">

          <div className="text-center mb-4">
            <h2>Create New Job</h2>
            <p>Post a new opportunity and hire the best candidates.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="row">

              <div className="col-md-6 mb-3">
                <label>Job Title</label>
                <input
                  type="text"
                  className="form-control"
                  name="title"
                  placeholder="job title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>Company Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="company"
                  placeholder="company name"
                  value={formData.company}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>Location</label>
                <input
                  type="text"
                  className="form-control"
                  name="location"
                  placeholder="Location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>Salary</label>
                <input
                  type="number"
                  className="form-control"
                  name="salary"
                  placeholder="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label>Job Type</label>

                <select
                  className="form-select"
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Job Type</option>
                  <option>Full Time</option>
                  <option>Part Time</option>
                  <option>Internship</option>
                  <option>Remote</option>
                  <option>Hybrid</option>
                </select>
              </div>

              <div className="col-12 mb-4">
                <label>Job Description</label>

                <textarea
                  rows="6"
                  className="form-control"
                  name="description"
                  placeholder="Write complete job description..."
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <button
              type="submit"
              className="btn create-job-btn w-100"
            >
              Post Job
            </button>

          </form>

        </div>

      </div>
    </div>
  );
}

export default CreateJob;