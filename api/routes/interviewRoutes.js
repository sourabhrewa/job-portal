const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  scheduleInterview,
  getRecruiterInterviews,
  getCandidateInterviews,
  updateInterviewStatus,
} = require("../controllers/interviewController");

// Recruiter
router.post(
  "/schedule",
  protect,
  roleMiddleware("recruiter"),
  scheduleInterview
);

router.get(
  "/recruiter",
  protect,
  roleMiddleware("recruiter"),
  getRecruiterInterviews
);

router.put(
  "/:id",
  protect,
  roleMiddleware("recruiter"),
  updateInterviewStatus
);

// Job Seeker
router.get(
  "/candidate",
  protect,
  roleMiddleware("jobseeker"),
  getCandidateInterviews
);

module.exports = router;