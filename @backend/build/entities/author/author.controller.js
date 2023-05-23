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
exports.deleteAuthor = exports.editAuthor = exports.addAuthor = exports.getAuthor = exports.getAuthors = void 0;
const express_validator_1 = require("express-validator");
const AuthorServices = __importStar(require("./author.service"));
async function getAuthors(req, res) {
    try {
        const authors = await AuthorServices.getAuthorsList();
        return res.status(200).json(authors);
    }
    catch (err) {
        return res.status(500).json(err.message);
    }
}
exports.getAuthors = getAuthors;
async function getAuthor(req, res) {
    try {
        const id = +req.params.id;
        const author = await AuthorServices.getAuthorById(id);
        if (!author) {
            return res.status(404).json('Author could not be found');
        }
        return res.status(200).json(author);
    }
    catch (err) {
        return res.status(500).json(err.message);
    }
}
exports.getAuthor = getAuthor;
async function addAuthor(req, res) {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const author = req.body;
        const newAuthor = await AuthorServices.createAuthor(author);
        return res.status(201).json(newAuthor);
    }
    catch (err) {
        return res.status(500).json(err.message);
    }
}
exports.addAuthor = addAuthor;
async function editAuthor(req, res) {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const id = parseInt(req.params.id, 10);
    try {
        const author = req.body;
        const updatedAuthor = await AuthorServices.updateAuthor(author, id);
        return res.status(200).json(updatedAuthor);
    }
    catch (err) {
        return res.status(500).json(err.message);
    }
}
exports.editAuthor = editAuthor;
async function deleteAuthor(req, res) {
    const id = parseInt(req.params.id, 10);
    try {
        await AuthorServices.deleteAuthorById(id);
        return res.status(204).json('Author has been successfully deleted');
    }
    catch (err) {
        return res.status(500).json(err.message);
    }
}
exports.deleteAuthor = deleteAuthor;
