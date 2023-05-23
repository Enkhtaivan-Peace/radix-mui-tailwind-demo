"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteBook = exports.editBook = exports.addBook = exports.getBook = exports.getBooks = void 0;
const BookService = __importStar(require("./book.services"));
const express_validator_1 = require("express-validator");
async function getBooks(req, res) {
    try {
        const books = await BookService.getBookList();
        return res.status(200).json(books);
    }
    catch (error) {
        return res.status(500).json(error.message);
    }
}
exports.getBooks = getBooks;
async function getBook(req, res) {
    const id = parseInt(req.params.id, 10);
    try {
        const book = await BookService.getBook(id);
        if (book) {
            return res.status(200).json(book);
        }
    }
    catch (error) {
        return res.status(500).json(error.message);
    }
}
exports.getBook = getBook;
async function addBook(req, res) {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const book = req.body;
        const newBook = await BookService.createBook(book);
        return res.status(201).json(newBook);
    }
    catch (error) {
        return res.status(500).json(error.message);
    }
}
exports.addBook = addBook;
async function editBook(req, res) {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const id = parseInt(req.params.id, 10);
    try {
        const book = req.body;
        const updatedBook = await BookService.updateBookById(book, id);
        return res.status(201).json(updatedBook);
    }
    catch (error) {
        return res.status(500).json(error.message);
    }
}
exports.editBook = editBook;
async function deleteBook(req, res) {
    const id = parseInt(req.params.id, 10);
    try {
        await BookService.deleteBookById(id);
        return res.status(204).json("Book was successfully deleted");
    }
    catch (error) {
        return res.status(500).json(error.message);
    }
}
exports.deleteBook = deleteBook;
