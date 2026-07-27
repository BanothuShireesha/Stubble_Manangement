const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Storage Configuration
const storage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },

    filename: function (req, file, cb) {

        const uniqueName =
            "voice_" + Date.now() + path.extname(file.originalname || ".webm");

        cb(null, uniqueName);

    }

});

// Allow only audio files
const fileFilter = (req, file, cb) => {

    if (file.mimetype.startsWith("audio/")) {

        cb(null, true);

    } else {

        cb(new Error("Only audio files are allowed"), false);

    }

};

const uploadAudio = multer({

    storage,
    fileFilter

});

module.exports = uploadAudio;
