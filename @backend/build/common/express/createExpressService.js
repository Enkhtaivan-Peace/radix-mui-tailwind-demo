"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createExpressService = void 0;
const author_router_1 = require("../../entities/author/author.router");
const book_router_1 = require("../../entities/book/book.router");
const cors_1 = require("../cors");
const startExpress_1 = require("./startExpress");
const PORT = parseInt(process.env.PORT, 10);
if (!process.env.PORT) {
    process.exit(1);
}
function createExpressService(app, express) {
    app.use((0, cors_1.applyCors)());
    app.use(express.json());
    app.use('/api/authors', author_router_1.authorRouter);
    app.use('/api/books', book_router_1.bookRouter);
    void (0, startExpress_1.startExpress)(app, PORT);
}
exports.createExpressService = createExpressService;
