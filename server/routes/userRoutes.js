const express = require("express");
const router = express.Router();

// handler function
const {login, signUP,sendOTP, changePassword} = require("../controllers/Auth");
const {resetPasswordToken, resetPassword} = require("../controllers/ResetPassword");

const {auth} = require("../middlewares/auth");

// routes for login, signup, senOTp, changePassword
router.post ("/login", login);
router.post("/signUp", signUP);
router.post("/sendOTP", sendOTP);
router.post("/changePassword",auth, changePassword);

// routes for reset password
router.post ("/reset-Password-Token", resetPasswordToken);
router.post("/reset-Password", resetPassword);

module.exports = router;