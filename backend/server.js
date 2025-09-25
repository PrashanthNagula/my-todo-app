const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const todoRoutes = require("./routes/todoRoutes");

const app = express();

//middleware
app.use(express.json());
app.use(cors());

//routes
app.use("/api/todos", todoRoutes);

//connect to mongodb
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("connected"))
  .catch((err) => console.log(err));

  //start server
  const port = process.env.port || 5000;
  app.listen(port, () => console.log(`server running on port ${port}`));
