import joi from 'joi'

export const userValidation = joi.object({
    username: joi.string().max(10).required(),
    email: joi.string().email().required()
})