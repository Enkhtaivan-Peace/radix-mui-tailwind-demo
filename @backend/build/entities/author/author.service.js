"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAuthorById = exports.updateAuthor = exports.createAuthor = exports.getAuthorById = exports.getAuthorsList = void 0;
const db_server_1 = require("../../common/db/db.server");
async function getAuthorsList() {
    return db_server_1.db.author.findMany({
        select: {
            id: true,
            firstName: true,
            lastName: true,
            createdAt: true
        }
    });
}
exports.getAuthorsList = getAuthorsList;
async function getAuthorById(id) {
    return db_server_1.db.author.findUnique({
        where: {
            id,
        },
        select: {
            id: true,
            firstName: true,
            lastName: true,
            createdAt: true
        }
    });
}
exports.getAuthorById = getAuthorById;
async function createAuthor(author) {
    const { firstName, lastName } = author;
    return db_server_1.db.author.create({
        data: {
            firstName,
            lastName
        },
        select: {
            id: true,
            firstName: true,
            lastName: true
        }
    });
}
exports.createAuthor = createAuthor;
async function updateAuthor(author, id) {
    const { firstName, lastName, } = author;
    return db_server_1.db.author.update({
        where: {
            id
        },
        data: {
            firstName,
            lastName
        },
        select: {
            id: true,
            firstName: true,
            lastName: true
        }
    });
}
exports.updateAuthor = updateAuthor;
async function deleteAuthorById(id) {
    await db_server_1.db.author.delete({
        where: {
            id
        }
    });
}
exports.deleteAuthorById = deleteAuthorById;
