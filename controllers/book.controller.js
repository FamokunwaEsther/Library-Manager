// const Book = require("../models/book");
import Book from "../models/book.js";

// Create a new book
export const createBook = async (req, res) => {
    try {
        const newBook = new Book({
            title: req.body.title,
            Isbn: req.body.Isbn,
            borrowedBy: req.body.borrowedBy,
            returnDate: req.body.returnDate
        });
        await newBook.save();
        res.status(201).json({ message: 'Book created successfully', book: newBook });

    }
    catch (error) {
        res.status(500).json({ message: 'Error creating book', error });
    }
};

//borrow a book
export const borrowBook = async (req, res) => {
    try {
        const { studentId, attendantId, Dateborrowed } = req.body;
        const bookId = req.params.id;
        const book = await Book.findById(bookId);

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        if (book.status === 'out') {
            return res.status(400).json({ message: 'Book is already borrowed' });
        }

        book.status = 'out';
        book.borrowedBy = studentId;
        book.Issuedby = attendantId;
        book.returnDate = returnDate;

        await book.save();

        return res.status(200).json({ message: 'Book borrowed successfully', book });
    }
        catch (err)
        {
            return res.status(500).json({ message: 'Error borrowing book', error });
        }
    };

//return book    

export const returnBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) return res.status(404).json({ message: "Book not found" });

    if (book.status === "IN") {
      return res.status(400).json({ message: "Book is not borrowed" });
    }

    book.status = "IN";
    book.borrowedBy = null;
    book.issuedBy = null;
    book.returnDate = null;

    await book.save();

    res.json({ message: "Book returned successfully", book });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }     
}

//Book out (borrwed)

export const getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id)
      populate("authors")
      populate("borrowedBy")
      populate("issuedBy");

    if (!book) return res.status(404).json({ message: "Book not found" });

    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
