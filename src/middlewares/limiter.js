const rateLimit = require("express-rate-limit");


const loginLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 10, // Max 10 failed attempts per hour
    skipSuccessfulRequests: true,
    handler: (req, res) => {
        console.warn(`Bruteforce attempt detected from IP: ${req.ip}`);
        res.status(429).json({
            error: 'Too many failed login attempts. Please try again in an hour.'
        });
    }
});
const signupLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    message: {
        message: "Too many requests. Please try again later."
    }
});
module.exports = {
    loginLimiter,
    signupLimiter
}
