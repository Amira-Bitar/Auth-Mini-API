require("dotenv").config();
const jwt = require("jsonwebtoken");

class JwtService {



    generateAccessToken(payload) {
        return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN })
    }

   
    verifyAccessToken(token) {
        return jwt.verify(token, process.env.JWT_SECRET)
    }

   
}

module.exports = new JwtService();