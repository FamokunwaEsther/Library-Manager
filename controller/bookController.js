const Book = require("../models/book");

// Create a new book
exports.createbook = async (req, res) => {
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

//borrw a book
exports.borrowBook = async (req, res) => {
    try {
        const { studentId, attendantId, returnDate } = req.body;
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