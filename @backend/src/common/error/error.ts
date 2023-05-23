import { NextFunction, Request, Response } from "express";

export function errorHandling(req: Request, res: Response, next: NextFunction) {
    const error = new Error('Not found')
    res.status(404).json({
        message: error.message
    })
}