const express = require("express");
const router = express.Router();

const protect = require("../middlewares/auth");
const restrictTo = require("../middlewares/role");
const {registerValidation,loginValidation,deleteUserValidation}=require("../validation/authvalidate");
const {
  welcome,
  accountSummary,
  adminOverview,
  getAllUsers,
  deleteUser,
} = require("../controllers/protected.controller");

const { param } = require("express-validator");
const validate = require("../middlewares/validate");

// User routes (أي مستخدم)
router.get("/me/welcome", protect, welcome);
router.get("/me/account-summary", protect, accountSummary);

//Admin routes
router.get("/admin/overview", protect, restrictTo("admin"), adminOverview);

router.get("/admin/users", protect, restrictTo("admin"), getAllUsers);

router.delete(
  "/admin/users/:id",
  protect,
  restrictTo("admin"),
  deleteUserValidation,
  deleteUser
);

module.exports = router;