const express = require('express');
const {getAllBooks, getBookById, createBook, updateBook, deleteBook} = require('../controllers/book-controller');

//create express router 
const router = express.Router();

//all the routes that are related to books
router.get('/get', getAllBooks);
router.get('/get/:id', getBookById);
router.post('/create', createBook);
router.put('/update/:id', updateBook);
router.delete('/delete/:id', deleteBook);

module.exports = router;