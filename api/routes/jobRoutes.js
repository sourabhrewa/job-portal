const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  createJob, getAllJobs,   getMyJobs, getJobById, updateJob, deleteJob,   getDashboardStats,
} = require("../controllers/jobController");

router.post("/", protect,   roleMiddleware("recruiter"), createJob);
router.get("/", getAllJobs);
router.get(
  "/dashboard-stats",
  protect,
  roleMiddleware("recruiter"),
  getDashboardStats
);

router.get( "/my", protect, roleMiddleware("recruiter"), getMyJobs);
router.get("/:id", getJobById);
router.put("/:id", protect,  roleMiddleware("recruiter"), updateJob);

router.delete("/:id", protect,  roleMiddleware("recruiter"), deleteJob);


module.exports = router;