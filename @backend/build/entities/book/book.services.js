"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteBookById = exports.updateBookById = exports.createBook = exports.getBook = exports.getBookList = void 0;
const db_server_1 = require("../../common/db/db.server");
async function getBookList() {
    return db_server_1.db.book.findMany({
        select: {
            id: true,
            title: true,
            datePublished: true,
            isFiction: true,
            author: {
                select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                },
            },
            //   authorId: true,
        },
    });
}
exports.getBookList = getBookList;
;
async function getBook(id) {
    return db_server_1.db.book.findUnique({
        where: {
            id,
        },
        select: {
            id: true,
            title: true,
            isFiction: true,
            datePublished: true,
            author: {
                select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                },
            },
        },
    });
}
exports.getBook = getBook;
;
async function createBook(book) {
    const { title, authorId, datePublished, isFiction } = book;
    const parsedDate = new Date(datePublished);
    return db_server_1.db.book.create({
        data: {
            title,
            authorId,
            isFiction,
            datePublished: parsedDate,
        },
        select: {
            id: true,
            title: true,
            isFiction: true,
            datePublished: true,
            author: {
                select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                },
            },
        },
    });
}
exports.createBook = createBook;
;
async function updateBookById(book, id) {
    const { title, isFiction, datePublished, authorId } = book;
    return db_server_1.db.book.update({
        where: {
            id,
        },
        data: {
            title,
            isFiction,
            datePublished,
            authorId,
        },
        select: {
            id: true,
            title: true,
            isFiction: true,
            datePublished: true,
            author: {
                select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                },
            },
        },
    });
}
exports.updateBookById = updateBookById;
;
async function deleteBookById(id) {
    await db_server_1.db.book.delete({
        where: {
            id,
        },
    });
}
exports.deleteBookById = deleteBookById;
;
