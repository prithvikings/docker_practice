import express from "express";
import dbconnect from "./src/database/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

const port = process.env.PORT || 3000;
// Configure CORS to allow credentials and a specific origin
const corsOptions = {
  origin: "https://your-frontend-domain.com", // no trailing slash
  credentials: true,
};


app.use(cors(corsOptions)); // Use the cors middleware
app.use(express.json());
app.use(cookieParser());


import authRouter from "./src/routes/auth.js"
import todoRouter from "./src/routes/ToDo.js"

app.use("/auth", authRouter);
app.use("/todo", todoRouter);

dbconnect().then(() => {
  console.log("Database connected successfully");
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
});
