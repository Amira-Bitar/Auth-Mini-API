const path = require("path");
require("dotenv").config({
  path: path.resolve(__dirname, "../../.env")
});
const User = require("../models/User");
const connectDB = require("../utils/connectDB");
const passwordService = require("../utils/passwordService");

const createAdmin = async () => {
    await connectDB();
console.log(process.env.MONGODB_URI);
    const adminData = {
        name: process.env.ADMIN_NAME,
        email: process.env.ADMIN_EMAIL,
        password: await passwordService.hashPassword(process.env.ADMIN_PASSWORD),
        role: "admin"
    }

    const admin = await User.findOne({ role: "admin" });

    if(admin) {
        throw new Error("Admin is already exist");
    }

    await User.create(adminData);
}

createAdmin()
    .then(e => {
        console.log("DONE Successfully");
    })
    .catch(err => {
        console.log("ERROR:", err.message);
    })
    .finally(() => {
        console.log("END THE TASK");
        process.exit();
    })