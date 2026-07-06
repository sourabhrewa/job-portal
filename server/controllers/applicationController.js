const Application = require("../models/Application");
const Job = require("../models/Job");

const applyJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    const alreadyApplied = await Application.findOne({
      userId: req.user.id,
      jobId: req.params.jobId,
    });

    if (alreadyApplied) {
      return res.status(409).json({
        message: "Already applied",
      });
    }

    // Resume check
    if (!req.file) {
      return res.status(400).json({
        message: "Resume is required",
      });
    }

    const application = await Application.create({
      userId: req.user.id,
      jobId: req.params.jobId,
      resume: req.file.filename,
      coverLetter: req.body.coverLetter,
    });

    res.status(201).json({
      message: "Application submitted successfully",
      application,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      userId: req.user.id,
    }).populate("jobId", "title company location salary");

    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getApplicantsByJob = async (req, res) => {
  try {
    const applications = await Application.find({
      jobId: req.params.jobId,
    })
      .populate("userId", "name email")
      .populate("jobId", "title company");

    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    res.json({
      message: "Status Updated",
      application,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  applyJob, getMyApplications, getApplicantsByJob,  updateApplicationStatus,
};