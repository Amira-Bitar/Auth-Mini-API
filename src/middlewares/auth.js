const cookiesService = require("../utils/cookiesService");
const jwtService = require("../utils/jwtService");
const User = require("../models/User");

const auth = async (req, res, next) => {
  try {
    const token = cookiesService.getAccessToken(req);

    if (!token) {
      return res.status(401).json({
        message: "Not authenticated",
      });
    }
    const decoded = jwtService.verifyAccessToken(token);

    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(401).json({
        message: "User not exists",
      });
    }
    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Not authenticated",
      error: error.message,
    });
  }
};

module.exports = auth;