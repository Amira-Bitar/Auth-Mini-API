const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const asyncHandler = require("../utils/asyncHandler");
const auth = require("../middlewares/auth");

const { loginLimiter,signupLimiter } = require("../middlewares/limiter");
const {registerValidation,loginValidation}=require("../validation/authvalidate");
router.get("/profile",  [auth], asyncHandler(authController.profile))

// name, phone, email, password
router.post("/signup", signupLimiter,[...registerValidation], asyncHandler(authController.signup ))

router.post("/login", loginLimiter,[...loginValidation], asyncHandler(authController.login))

router.post("/logout", [auth], asyncHandler(authController.logout))


module.exports = router;

