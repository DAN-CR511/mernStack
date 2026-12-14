import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import asyncHandler from 'express-async-handler'
import User from '../models/userModel.js'

import type { Request, Response } from 'express'

type RegisterRequestBody = {
    name?: string
    email?: string
    password?: string
}

type LoginRequestBody = {
    email?: string
    password?: string
}

// @desc     Register new user
// @route    POST /api/users
// @access   Public

const registerUser = asyncHandler(async (
    req: Request<{}, any, RegisterRequestBody>, 
    res: Response
) => {
    const{ name, email, password } = req.body ?? {}

    if(
        typeof name !== 'string' || !name.trim() ||
        typeof email !== 'string' || !email.trim() ||
        typeof password !== 'string' || !password.trim()
    ) {
        res.status(400)
        throw new Error('Please add all fields')
    }

    // Check if user exists
    const userExists = await User.findOne({email})

    if(userExists) {
       res.status(400)
       throw new Error('User already exists')
    }

    // Hash password
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    // Create user
    const user = await User.create({
        name,
        email,
        password: hashedPassword
    })

    if (user) {
        res.status(201).json({
            _id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user.id)
        })
    } else {
        res.status(400)
        throw new Error('Invalid user data')
    }
})

// @desc    Authenticate a user
// @route   POST /api/users/login
// @access  Public


const loginUser = asyncHandler(async (req: Request<{}, any, LoginRequestBody>, res: Response) => {
    const { email, password } = req.body ?? {}

    // Validate incoming data
    if (
        typeof email !== 'string' ||
        typeof password !== 'string' ||
        !email.trim() ||
        !password
    ) {
        res.status(400)
        throw new Error('Invalid credentials')
    }

    // Normalize email
    const normalizedEmail = email.trim().toLowerCase()

    // Check if user exists
    const user = await User.findOne({ email: normalizedEmail })

    // Check if user exists and password matches
    if (!user || !(await bcrypt.compare(password, user.password))) {
        res.status(400)
        throw new Error('Invalid credentials')
    }

    // Return user data and token
    res.status(200).json({
        _id: user.id,
        name: user.name,
        email: user.email,
        token: generateToken(user.id),
    })
})

// @desc    Get user data
// @route   GET /api/users/me
// @access  Private

const getMe = asyncHandler(async(req: Request, res: Response) => {
    const user = await User.findById(req.user.id)

    if (!user) {
        res.status(404)
        throw new Error('User not found')
    }

    res.status(200).json({
        id: user.id,
        name: user.name,
        email: user.email,
    })
})

// Generate JWT 
const generateToken = (id: string): string => {
    const jwtSecret = process.env.JWT_SECRET
    if (!jwtSecret) {
        throw new Error('JWT_SECRET is not defined')
    }
    
    return jwt.sign({ id }, jwtSecret, {
        expiresIn: '30d',
    })
}

export {
    registerUser,
    loginUser,
    getMe,
}