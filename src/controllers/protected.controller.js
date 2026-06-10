const User = require("../models/User");

//all
exports.welcome = (req, res) => {
  res.json({
    message: `Welcome ${req.user.name || "User"}`,
  });
};

//all
exports.accountSummary = (req, res) => {
  res.json({
    summary: {
      id: req.user._id,
      email: req.user.email,
      role: req.user.role,
      joinedAt: req.user.createdAt,
    },
  });
};

//admin only
exports.adminOverview = async (req, res) => {
  const usersCount = await User.countDocuments({ role: "user" });
  const adminsCount = await User.countDocuments({ role: "admin" });

  res.json({
    overview: {
      users: usersCount,
      admins: adminsCount,
      total: usersCount + adminsCount,
    },
  });
};

exports.getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");

  res.json({
    results: users.length,
    users,
  });
};

exports.deleteUser = async (req, res) => {
  const { id } = req.params;

  if (req.user._id.toString() === id) {
    return res.status(400).json({
      message: "You cannot delete yourself",
    });
  }

  const user = await User.findByIdAndDelete(id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.json({
    message: "User deleted successfully",
  });
};