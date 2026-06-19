const express = require("express");

const { register, login } = require("../controllers/auth.controller.js");
const { getCurrentUser, logout } = require("../controllers/auth.controller.js");
const protect = require("../middleware/protect.js");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getCurrentUser);
router.post("/logout", logout);

module.exports = router;
