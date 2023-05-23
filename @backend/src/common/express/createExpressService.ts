import { Server } from "http";
import { Express } from "express";
import { authorRouter } from '../../entities/author/author.router'
import { bookRouter } from '../../entities/book/book.router'
import { applyCors } from '../cors'
import { startExpress } from "./startExpress";
import { expressServiceLogger, socketServiceLogger } from "../logger/logger";
import { errorHandling } from "../error/error";

const PORT: number = parseInt(process.env.PORT as string, 10)
if(!process.env.PORT) {
    process.exit(1)
}
export function createExpressService(app: Express, express:any, httpServer:Server ) {
    app.use(applyCors())
    app.use(express.json())
    app.use(expressServiceLogger)
    app.use('/api/status', socketServiceLogger)
    app.use('/api/authors', authorRouter)
    app.use('/api/books', bookRouter)
    app.use(errorHandling)
    void startExpress(httpServer, PORT)
}