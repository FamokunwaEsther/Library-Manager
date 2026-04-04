import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

import bookRoutes from "./routes/book.routes.js";
// import authorRoutes from "./routes/author.routes.js";
// import studentRoutes from "./routes/student.routes.js";
// import attendantRoutes from "./routes/attendant.routes.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/books", bookRoutes);
// app.use("/authors", authorRoutes);
// app.use("/students", studentRoutes);
// app.use("/attendants", attendantRoutes);

// Test route (VERY IMPORTANT)
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Connect DB + Start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");

    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch(err => console.log(err));