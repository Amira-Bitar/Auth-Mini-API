const User = require("../models/User");

const passwordService = require("../utils/passwordService");
const jwtService = require("../utils/jwtService");
const cookiesService = require("../utils/cookiesService");

class AuthController {

  
    signup  = async (req, res) => {
        const { name, email, password } = req.body;

        const hashed = await passwordService.hashPassword (password);

        let user = await User.create({ name, email, password: hashed });
        user = user.toObject();

        delete user.password;

        res.status(201).json({message: "User registered successfully", user });
    }
     

    login = async (req, res) => {
        const { email, password } = req.body;

        let user = await User.findOne({ email }).select("+password");;

        if(!user) {
            return res.status(400).json("Invalid Data")
        } 

     

        const isVerified = await passwordService.verifyPassword(user.password, password)
        if(!isVerified) {
            return res.status(400).json("Invalid Data(wrong email or password)");
        }
        const payload = {
            userId: user._id,
            role: user.role
        };
        const token = jwtService.generateAccessToken(payload);

        

        user = user.toObject();
        delete user.password;

        cookiesService.setAccessToken(res, token);

        res.status(200).json({  
             message: "User logged in successfully",
            user })
    }
    logout = async (req, res) => {
        cookiesService.clearTokens(res);
        res.status(200).json({  
             message:"Logged out Successfully"});
    }
    profile = async (req, res) => {
        if (!req.user) {
            return res.status(401).json({ msg:"wrong token"});
        }

        const user = await User.findById(req.user._id).select("-password");

        res.status(200).json({ data: user });
    }
}

module.exports = new AuthController();
