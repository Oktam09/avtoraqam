const express = require("express");
const fileupload = require("express-fileupload");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const http = require("http");
const { Server } = require("socket.io");

dotenv.config();

const authRouter = require("./src/router/authRouter");
const auctionRouter = require("./src/router/auktionRouter");
const telegramRouter = require("./src/router/telegeramRouter");
const plateRouter = require("./src/router/plateRouter")
// const adminRouter = require("./src/router/adminRouter")



const app = express();
const server = http.createServer(app);



app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  fileupload({
    useTempFiles: true,
    tempFileDir: path.join(__dirname, "tmp"),
    createParentPath: true,
  })
);


app.use("/api", authRouter);
app.use("/api/auction ", auctionRouter)
app.use("/api/telegram", telegramRouter);
app.use("/api/plate/create", plateRouter)
// app.use("api", adminRouter)


const PORT = process.env.PORT || 5000;

const MONGO_URL = process.env.MONGO_URL;

mongoose
  .connect(MONGO_URL)
  .then(() => {
    server.listen(PORT, () => {
      console.log(`✅ Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
  });
