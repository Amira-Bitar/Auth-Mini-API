require("dotenv").config({ path: "../../.env" });
const mongoose = require("mongoose");

const connectDB = async () => {
    mongoose.connect(process.env.MONGODB_URI)
        .then(() => {
            console.log("Connected to database successfully")
        })
        .catch(err => {
            console.log("Mongodb Error:", err.message);
        })
}

module.exports = connectDB