const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  applyJob,
  getMyApplications,
  getApplicantsByJob,
  updateApplicationStatus,
} = require("../controllers/applicationController");

// Apply Job + Resume Upload
router.post(
  "/:jobId",
  protect,
  roleMiddleware("jobseeker"),
  upload.single("resume"),
  applyJob
);

router.get("/my", protect, getMyApplications);

router.get("/job/:jobId", protect, getApplicantsByJob);

router.put(
  "/status/:id",
  protect,
  roleMiddleware("recruiter"),
  updateApplicationStatus
);

module.exports = router;