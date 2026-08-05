const Book = require('../models/book')

const getAllBooks = async (req, res) => {
    try {
        const allBooks = await Book.find({})
        if (allBooks?.length > 0) {
            res.status(200).json({
                success: true,
                message: 'List of books fetched successfully',
                data: allBooks
            })
        } else {
            res.status(404).json({
                success: false,
                message: 'No books found',
            })
        }
    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: 'Something went wrong'
        })

    }
}
const getBookById = async (req, res) => {
    try {
        const id = req.params.id
        const bookDetails = await Book.findById(id)
        if (!bookDetails) {
            return res.status(404).json({
                success: false,
                message: 'Book not found, try with different id'
            })
        } else {
            res.status(200).json({
                success: true,
                data: bookDetails
            })
        }
    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: 'Something went wrong'
        })
    }
}
const createBook = async (req, res) => {
    try {
        const newBookForm = req.body
        const newCreatedBook = await Book.create(newBookForm)
        if (newBookForm) {
            res.status(200).json({
                success: true,
                message: 'Book added',
                data: newCreatedBook
            })
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Internal Server Error',
            error: error.message
        });
    }
}
const updateBook = async (req, res) => {
    try {
        const formData = req.body
        const updatedBook = await Book.findByIdAndUpdate(req.params.id, formData, {new:true})
        if (!updatedBook) {
            return res.status(404).json({
                success: false,
                message: 'Book not found, try with different id'
            })
        } else {
            res.status(200).json({
                success: true,
                message: 'Book updated successfully',
                data: updatedBook
            })
        }
    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: 'Something went wrong'
        })
    }
}
const deleteBook = async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id)
        if (!deletedBook) {
            return res.status(404).json({
                success: false,
                message: 'Book not found, try with different id'
            })
        } else {
            res.status(200).json({
                success: true,
                data: deletedBook
            })
        }
    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: 'Something went wrong'
        })
    }
}


module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook }