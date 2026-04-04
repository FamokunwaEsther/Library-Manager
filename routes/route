// routes/book.routes.js
import express from "express";
import {
  createBook,
  getBooks,
  getBook,
  borrowBook,
  returnBook
} from "../controllers/book.controller.js";

const router = express.Router();

router.post("/", createBook);
router.get("/", getBooks);
router.get("/:id", getBook);

router.post("/:id/borrow", borrowBook);
router.post("/:id/return", returnBook);

export default router;