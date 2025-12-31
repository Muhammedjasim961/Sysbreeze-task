const express = require("express");
const app = express();
const mongoose = require("mongoose");
const blogsRouter = require("./routers/blogsRouter");
const dotenv = require("dotenv");
const cors = require("cors");
const userAuthRouter = require("./routers/userAuth");
const bodyParser = require("body-parser");
dotenv.config();

//app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  console.log("➡️", req.method, req.url, "BODY:", req.body);
  next();
});
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

//app.use(express.static("public"));
app.use("/api/auth", userAuthRouter);
app.use("/api", blogsRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

app.get("/", (req, res) => {
  res.send("API is running...");
});
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(process.env.PORT, () =>
      console.log(`Server running ${process.env.PORT}`)
    );
  })
  .catch(console.error);
