const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());

// Connect MongoDB
mongoose
.connect('mongodb://127.0.0.1:27017/bookstore')
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log('Database Error:', err));

// Book Schema
const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    }
});

// Book Model
const Book = mongoose.model('Book', bookSchema);


// POST /api/books
app.post('/api/books', async (req, res) => {

    try {

        const book = new Book({
            title: req.body.title,
            author: req.body.author,
            price: req.body.price
        });

        const savedBook = await book.save();

        res.status(201).json(savedBook);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});


// GET ALL BOOKS
app.get('/api/books', async (req, res) => {

    try {

        const books = await Book.find();

        res.json(books);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// GET BOOK BY ID
app.get('/api/books/:id', async (req, res) => {

    try {

        const book = await Book.findById(req.params.id);

        if (!book) {

            return res.status(404).json({
                message: 'Book not found'
            });

        }

        res.json(book);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// UPDATE BOOK
app.put('/api/books/:id', async (req, res) => {

    try {

        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedBook) {

            return res.status(404).json({
                message: 'Book not found'
            });

        }

        res.json(updatedBook);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});


// DELETE BOOK
app.delete('/api/books/:id', async (req, res) => {

    try {

        const deletedBook = await Book.findByIdAndDelete(req.params.id);

        if (!deletedBook) {

            return res.status(404).json({
                message: 'Book not found'
            });

        }

        res.json({
            message: 'Book deleted successfully'
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


app.listen(3000, () => {
    console.log('Server running on port 3000');
});