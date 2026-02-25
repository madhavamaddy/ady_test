const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const chatController = require("../controllers/chatController");


router.post("/chat", auth, chatController.chat);

module.exports = router;
