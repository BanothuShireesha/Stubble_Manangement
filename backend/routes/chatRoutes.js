const express = require("express");
const router = express.Router();

const chatController = require("../controllers/chatController");
const uploadAudio = require("../middleware/uploadAudio");

// Send Message
router.post("/send", chatController.sendMessage);

// Send Voice Message
router.post("/send-voice", uploadAudio.single("voice"), chatController.sendVoiceMessage);

// Get Conversation
router.get("/:senderId/:receiverId", chatController.getConversation);
router.get("/conversations/:userId/:role", chatController.getConversations);

module.exports = router;