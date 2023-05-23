import { Express, Request, Response, NextFunction } from "express";
import { ServerSocket } from "../socket/socket";

export function expressServiceLogger( req:Request, res:Response, next:NextFunction) {
    console.info(`Method: [${req.method}] - URL: [${req.url}] - IP: [${req.socket.remoteAddress}]`)

    res.on('finish', () => {
        console.info(`Method: [${req.method}] - URL: [${req.url}] - STATUS: [${res.statusCode}] - IP: [${req.socket.remoteAddress}]`)
    })

    next()
}

export function socketServiceLogger(req:Request, res: Response, next: NextFunction) {
    return res.status(200).json({ users: ServerSocket.instance.users })
}
