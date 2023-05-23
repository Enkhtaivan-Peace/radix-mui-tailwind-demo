"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookRouter = void 0;
const express_1 = __importDefault(require("express"));
const express_validator_1 = require("express-validator");
const book_controller_1 = require("./book.controller");
exports.bookRouter = express_1.default.Router();
exports.bookRouter.get("/", book_controller_1.getBooks);
exports.bookRouter.get("/:id", book_controller_1.getBook);
exports.bookRouter.post("/", (0, express_validator_1.body)("title").isString(), (0, express_validator_1.body)("authorId").isInt(), (0, express_validator_1.body)("datePublished").isDate().toDate(), (0, express_validator_1.body)("isFiction").isBoolean(), book_controller_1.addBook);
exports.bookRouter.put("/:id", (0, express_validator_1.body)("title").isString(), (0, express_validator_1.body)("authorId").isInt(), (0, express_validator_1.body)("datePublished").isDate().toDate(), (0, express_validator_1.body)("isFiction").isBoolean(), book_controller_1.editBook);
exports.bookRouter.delete("/:id", book_controller_1.deleteBook);
