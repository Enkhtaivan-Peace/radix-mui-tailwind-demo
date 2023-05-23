import express from "express";
import { body, validationResult } from "express-validator";
import { 
    addBook, 
    deleteBook, 
    editBook, 
    getBook, 
    getBooks 
} from "./book.controller";

export const bookRouter = express.Router();

bookRouter.get("/", getBooks);
bookRouter.get("/:id", getBook);

bookRouter.post(
  "/",
  body("title").isString(),
  body("authorId").isInt(),
  body("datePublished").isDate().toDate(),
  body("isFiction").isBoolean(),
  addBook
);

bookRouter.put(
  "/:id",
  body("title").isString(),
  body("authorId").isInt(),
  body("datePublished").isDate().toDate(),
  body("isFiction").isBoolean(),
  editBook
);

bookRouter.delete("/:id", deleteBook);