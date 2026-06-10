const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const xssSanitize = require("./src/middlewares/xss");
const errorHandler = require("./src/middlewares/errorHandler");
// const { limiter } = require("./src/middlewares/limiter");
const app = express();
app.use(express.json());
app.use(cookieParser());
require("dotenv").config();
app.use(xssSanitize);

app.use("/api/v1/auth", require("./src/routes/authRoutes")); 
app.use("/api/v1", require("./src/routes/protected.routes")); 
mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT, () => {
      console.log(`Server running at http://${process.env.HOST}:${process.env.PORT}`);
    });

  })
  .catch(err => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
  app.use(errorHandler);