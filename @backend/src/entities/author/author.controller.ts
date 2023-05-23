import type { Request, Response } from 'express'
import {  body, validationResult } from 'express-validator'
import * as AuthorServices from './author.service'

export async function getAuthors( req: Request, res: Response ) {
    try {
        const authors = await AuthorServices.getAuthorsList()
        return res.status(200).json(authors)
    } catch(err: any) {
        return res.status(500).json(err.message)
    }
}

export async function getAuthor( req: Request, res: Response ) {
    try {
        const id: number = +req.params.id
        const author = await AuthorServices.getAuthorById(id)
        if(!author) {
            return res.status(404).json('Author could not be found')
        }
        return res.status(200).json(author)
    } catch(err: any) {
        return res.status(500).json(err.message)
    }
}

export async function addAuthor(req: Request, res: Response) {
    const errors = validationResult(req)
    if(!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }
    try {
       const author = req.body
       const newAuthor = await AuthorServices.createAuthor(author)
       return res.status(201).json(newAuthor)
    } catch(err: any) {
        return res.status(500).json(err.message)
    }
}

export async function editAuthor(req: Request, res: Response) {
    const errors = validationResult(req)
    if(!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }
    const id:number = parseInt(req.params.id, 10)
    try {
        const author = req.body
        const updatedAuthor = await AuthorServices.updateAuthor(author, id)

        return res.status(200).json(updatedAuthor)
    } catch(err:any) {
        return res.status(500).json(err.message)
    }
}

export async function deleteAuthor(req:Request, res: Response) {
    const id:number = parseInt(req.params.id, 10)
    try {
        await AuthorServices.deleteAuthorById(id)
        return res.status(204).json('Author has been successfully deleted')
    } catch(err:any) {
        return res.status(500).json(err.message)
    } 
}