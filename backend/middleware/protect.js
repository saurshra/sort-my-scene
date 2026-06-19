const jwt = require("jsonwebtoken");
const User = require("../models/user.model.js");

const protect = async (req, res, next) => {
  try {
    const authHeader = req.cookies.token;

    if (!authHeader) {
      return res.status(401).json({
        message: "Unauthorized, Please login to access this resource",
      });
    }

    const decoded = jwt.verify(authHeader, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");
    req.user = user;

    next();
  } catch (error) {
    res.status(401).json({
      message: "Invalid token",
    });
  }
};

module.exports = protect;
