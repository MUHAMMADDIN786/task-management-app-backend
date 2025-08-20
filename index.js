require("dotenv").config();
require("express-async-errors");
const _ = require("lodash");
const express = require("express");
const cors = require("cors");
const user = require("./routes/user.router.js");
const boards = require("./routes/board.router.js");
const lists = require("./routes/list.router.js");
const tasks = require("./routes/task.router.js");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Enable CORS
app.use(
  cors({
    origin: "*",
  })
);

const { sequelize } = require('./models');

(async () => {
  try {
    await sequelize.authenticate();
    // For dev only; in prod use migrations
    await sequelize.sync();
    // await sequelize.sync({ force: true }); // Use with caution, drops tables
    // await sequelize.sync({ force: true, alter: true }); // Use with caution,

    console.log('DB connected');
    // start express app
  } catch (err) {
    console.error('DB connection error:', err);
    process.exit(1);
  }
})();

// Test endpoint
app.get("/test", (req, res) => {
  return res.send({ msg: "working" });
});
// Define other routes
app.use("/user", user);
app.use("/board", boards);
app.use("/list", lists);
app.use("/task", tasks);
// Error handling middleware

// Start the server
// app.listen(process.env.PORT, () => console.log("server running on port 9010"));
const server = app.listen(process.env.PORT || 9005, () => {
  console.log(`Server running on port ${process.env.PORT || 9005}`);
});
