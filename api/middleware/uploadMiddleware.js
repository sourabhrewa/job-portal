const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() + path.extname(file.originalname)
    );
  },
});

const fileFilter = (req, file, cb) => {

  // Resume
  if (file.fieldname === "resume") {

    if (file.mimetype === "application/pdf") {
      return cb(null, true);
    }

    return cb(new Error("Only PDF resume is allowed"), false);
  }

  // Profile Image
  if (file.fieldname === "profileImage") {

    if (
      file.mimetype === "image/jpeg" ||
      file.mimetype === "image/png" ||
      file.mimetype === "image/jpg"
    ) {
      return cb(null, true);
    }

    return cb(
      new Error("Only JPG, JPEG or PNG images are allowed"),
      false
    );
  }

  cb(new Error("Invalid file"), false);
};

const upload = multer({
  storage,
  fileFilter,
});

module.exports = upload;