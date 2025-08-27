import express from "express";

import userRoutes from "./routes/userRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json());

app.use(cookieParser());

dotenv.config();

const port = 3000;

app.get("/", (req, res) => {
  res.status(200).send("<h1>hello Akash</h1>");
});

// making a post point to insert data in that
app.use("/api/user", userRoutes);
app.use("/api/post", postRoutes);

app.listen(port, () => {
  console.log(`server is running at {http://localhost:${port}}`);
});
