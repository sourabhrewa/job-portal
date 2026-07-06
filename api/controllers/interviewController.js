const Interview = require("../models/Interview");
const User = require("../models/User");
const Job = require("../models/Job");
const { sendInterviewEmail } = require("../utils/emailService");

// Schedule Interview
const scheduleInterview = async (req, res) => {
  try {
    const {
      candidateId,
      jobId,
      interviewDate,
      interviewTime,
      mode,
      meetingLink,
      location,
      message,
    } = req.body;

    const interview = await Interview.create({
      candidateId,
      recruiterId: req.user.id,
      jobId,
      interviewDate,
      interviewTime,
      mode,
      meetingLink,
      location,
      message,
    });

    // Candidate details
    const candidate = await User.findById(candidateId);

    // Job details
    const job = await Job.findById(jobId);

    // Send Email
    await sendInterviewEmail({
      to: candidate.email,
      candidateName: candidate.name,
      company: job.company,
      jobTitle: job.title,
      interviewDate,
      interviewTime,
      mode,
      meetingLink,
      location,
      message,
    });

    res.status(201).json({
      message: "Interview Scheduled Successfully",
      interview,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// Recruiter Interviews
const getRecruiterInterviews = async (req, res) => {
  try {

    const interviews = await Interview.find({
      recruiterId: req.user.id,
    })
      .populate("candidateId", "name email")
      .populate("jobId", "title company");

    res.status(200).json(interviews);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Candidate Interviews
const getCandidateInterviews = async (req, res) => {
  try {

    const interviews = await Interview.find({
      candidateId: req.user.id,
    })
      .populate("recruiterId", "name email")
      .populate("jobId", "title company");

    res.status(200).json(interviews);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Interview Status
const updateInterviewStatus = async (req, res) => {
  try {

    const interview = await Interview.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
      },
      {
        new: true,
      }
    );

    if (!interview) {
      return res.status(404).json({
        message: "Interview not found",
      });
    }

    res.status(200).json({
      message: "Interview Updated",
      interview,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  scheduleInterview,
  getRecruiterInterviews,
  getCandidateInterviews,
  updateInterviewStatus,
};