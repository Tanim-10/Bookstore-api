const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required"], maxLength: [100, "Title cannot exceed 100 characters"],
        trim: true
    },
    author: {
        type: String,
        required: [true, "Author is required"], maxLength: [50, "Title cannot exceed 100 characters"],
        trim: true
    },
    year: {
        type: Number,
        required: [true, "Publication year is required"],
        min: [1450, "Year cannot be before 1450"],
        max: [new Date().getFullYear(), "Year cannot be in the future"]
    },
    createdAt : {
        type : Date,
        default : Date.now
    }
})

module.exports =mongoose.model('Book', bookSchema)