import * as BookService from "./book.services";
import type { Request, Response } from "express";
import { body, validationResult } from "express-validator";

export async function getBooks(req: Request, res: Response) {
    try {
        const books = await BookService.getBookList()
        return res.status(200).json(books);
    } catch (error: any) {
        return res.status(500).json(error.message);
    }
}

export async function getBook(req: Request, res: Response) {
    const id: number = parseInt(req.params.id, 10);
    try {
        const book = await BookService.getBook(id);
        if (book) {
            return res.status(200).json(book);
        }
    } catch (error: any) {
        return res.status(500).json(error.message);
    }
}

export async function addBook(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const book = req.body;
        const newBook = await BookService.createBook(book);
        return res.status(201).json(newBook);
    } catch (error: any) {
        return res.status(500).json(error.message);
    }
  }

export async function editBook(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const id: number = parseInt(req.params.id, 10);
    try {
        const book = req.body;
        const updatedBook = await BookService.updateBookById(book, id);
        return res.status(201).json(updatedBook);
    } catch (error: any) {
        return res.status(500).json(error.message);
    }
}

export async function deleteBook(req: Request, res: Response)  {
    const id: number = parseInt(req.params.id, 10);
    try {
        await BookService.deleteBookById(id);
        return res.status(204).json("Book was successfully deleted");
    } catch (error: any) {
        return res.status(500).json(error.message);
    }
  }
