import jwt from 'jsonwebtoken'
import asyncHandler from 'express-async-handler'
import User from '../models/userModel.js'
import type { Request, Response, NextFunction } from 'express'

const protect = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    let token: string | undefined

    if (
        req.headers.authorization && 
        req.headers.authorization.startsWith('Bearer ')
    )  {
        try {
            // Get token from header
            token = req.headers.authorization.split(' ')[1]

            if (!token){
                res.status(401)
                throw new Error('Not authorized, no token')
            }

            // Verify token 
            const jwtSecret = process.env.JWT_SECRET

            if (!jwtSecret) {
                throw new Error('JWT_SECRET is not defined')
            }

            const decoded = jwt.verify(token, jwtSecret)

            if ( typeof decoded === 'string' || typeof decoded.id !== 'string') {
                throw new Error('Invalid token payload')
            }

            // Get user from the token
            const user = await User.findById(decoded.id).select('-password')

            if (!user) {
                res.status(401)
                throw new Error('User not found')
            }

            req.user = {
                id: user.id,
            }

            next()
        } catch (error) {
           console.log(error)
           res.status(401)
           throw new Error('Not authorized')

        }
    }

    if(!token) {
        res.status(401)
        throw new Error('Not authorized, no token')
    }
})

export { protect }