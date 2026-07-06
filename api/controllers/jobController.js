const Job = require("../models/Job");
const Application = require("../models/Application");
const Interview = require("../models/Interview");

const createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      salary,
      description,
        jobType,
    } = req.body;

    if (
  !title ||
  !company ||
  !location ||
  !salary ||
  !description ||
  !jobType
) {
  return res.status(400).json({
    message: "All fields are required",
  });
}

    const job = await Job.create({
      title,
      company,
      location,
      salary,
      description,
        jobType,
      recruiterId: req.user.id,
    });

    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getAllJobs = async (req, res) => {
  try {
    const {
      keyword,
      location,
      jobType,
      page = 1,
      limit = 5,
      sort,
    } = req.query;

    const filter = {};

    // Search by Job Title
    if (keyword) {
      filter.title = {
        $regex: keyword,
        $options: "i",
      };
    }

    // Filter by Location
    if (location) {
      filter.location = {
        $regex: location,
        $options: "i",
      };
    }

    // Filter by Job Type
    if (jobType) {
      filter.jobType = jobType;
    }

    // Sorting
    let sortOption = {};

    if (sort === "newest") {
      sortOption = { createdAt: -1 };
    } else if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    } else if (sort === "salary") {
      sortOption = { salary: -1 };
    }

    const jobs = await Job.find(filter)
      .populate("recruiterId", "name email")
      .sort(sortOption)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const totalJobs = await Job.countDocuments(filter);

    res.status(200).json({
      totalJobs,
      currentPage: Number(page),
      totalPages: Math.ceil(totalJobs / Number(limit)),
      jobs,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      recruiterId: req.user.id,
    }).populate("recruiterId", "name email");

    res.status(200).json({
      jobs,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate("recruiterId", "name email");

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const updateJob = async (req, res) => {
  try {
    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedJob) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.status(200).json(updatedJob);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const deleteJob = async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);

    // Delete all applications of this job
    await Application.deleteMany({
      jobId: req.params.id,
    });

    res.status(200).json({
      message: "Job deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getDashboardStats = async (req, res) => {
  try {

    // Total Jobs
    const totalJobs = await Job.countDocuments({
      recruiterId: req.user.id,
    });

    // Recruiter ke jobs
    const recruiterJobs = await Job.find({
      recruiterId: req.user.id,
    });

    const jobIds = recruiterJobs.map(job => job._id);

    // Total Applicants
    const totalApplicants = await Application.countDocuments({
      jobId: { $in: jobIds },
    });

    // Accepted Candidates
    const acceptedCandidates = await Application.countDocuments({
      jobId: { $in: jobIds },
      status: "accepted",
    });

    // Interviews
    const totalInterviews = await Interview.countDocuments({
      recruiterId: req.user.id,
    });

    res.status(200).json({
      totalJobs,
      totalApplicants,
      acceptedCandidates,
      totalInterviews,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  createJob, getAllJobs,   getMyJobs, getJobById, updateJob, deleteJob,   getDashboardStats,
};