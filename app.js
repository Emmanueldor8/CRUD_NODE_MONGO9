const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const userRoute = require("./routes/user");

//Setings

const app = express();
const port = process.env.PORT || 3000;

//Middleware
app.use(express.json());
app.use("/api", userRoute);

//Routes
app.get("/", (req, res) => {
  res.send("Hello World!");
});

//Connect to MongoDb

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch((error) => console.log(error));

//Server listening
app.listen(port, () => console.log("Server listening to", port));
