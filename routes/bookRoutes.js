const express = require('express');
const router = express.Router();

const Book = require('../models/Book');


// CREATE BOOK
router.post('/', async (req, res) => {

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
router.get('/', async (req, res) => {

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
router.get('/:id', async (req, res) => {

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
router.put('/:id', async (req, res) => {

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
router.delete('/:id', async (req, res) => {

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

module.exports = router;