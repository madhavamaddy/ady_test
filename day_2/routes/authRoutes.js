const express = require("express");
const { register, login, logout, getProfile,googleLogin } = require("../controllers/authController");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/google-login", googleLogin);
router.post("/login", login);
router.post("/logout", auth, logout); 
router.get("/me", auth, getProfile);


module.exports = router;
