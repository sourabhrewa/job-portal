const express = require("express");

const router = express.Router();
const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const { registerUser, loginUser, getProfile, uploadResume, updateProfile,} = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getProfile);
router.post("/upload-resume", protect, upload.single("resume"), uploadResume );
router.put( "/profile", protect, upload.single("profileImage"), updateProfile );

module.exports = router;