import express, { response } from 'express'
import { getAuthors, getAuthor, addAuthor, deleteAuthor, editAuthor } from './author.controller'
import { body } from 'express-validator'
export const authorRouter = express.Router()

authorRouter.get('/', getAuthors)
authorRouter.get('/:id', getAuthor)
authorRouter.post('/', 
    body('firstName').isString(), 
    body('lastName').isString(), 
    addAuthor);

authorRouter.put('/:id',  
    body('firstName').isString(), 
    body('lastName').isString(), 
    editAuthor)
authorRouter.delete('/:id', deleteAuthor)