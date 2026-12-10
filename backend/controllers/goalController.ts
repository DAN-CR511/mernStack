import asyncHandler from 'express-async-handler'

import Goal from '../models/goalModel.js'

import type { Request, Response } from 'express'


// @desc Get goals
// @route GET /api/goals
// @access Private
const getGoals = asyncHandler(async (req: Request, res: Response) => {
    const goals = await Goal.find({ user: req.user.id })

    res.status(200).json(goals)
})

// @desc Set goals
// @route POST /api/goals
// @access Private
type GoalRequestBody = {
    text?: string
}
const setGoal = asyncHandler(async (
    req: Request<{}, any, GoalRequestBody>, 
    res: Response
) => {

    // Your validation
    if (typeof req.body.text !== 'string' || !req.body.text.trim()) {
        res.status(400)
        throw new Error('Please provide valid goal text')
    }

// Your Goal.create() logic
const goal = await Goal.create({
    text: req.body.text,
    user: req.user.id,
})


// Your response
    res.status(200).json(goal)
})

// @desc Update goals
// @route PUT/api/goals/:id
// @access Private

type GoalParams = {
    id: string
}
const updateGoal = asyncHandler(async (
    req: Request<GoalParams, any, GoalRequestBody>, 
    res: Response
) => {
    const goal = await Goal.findById(req.params.id)

    if(!goal) {
        res.status(404)
        throw new Error('Goal not found')
    }

    if (typeof req.body.text !== 'string' || !req.body.text.trim()) {
        res.status(400)
        throw new Error('Please provide valid goal text')
    }

    // Make sure the logged in user matches the goal user
    if (goal.user.toString() !== req.user.id) {
        res.status(403)
        throw new Error('User not authorized')
    }
 
    // Only allow the text field to be updated
    const updatedGoal = await Goal.findByIdAndUpdate(
        req.params.id, 
        {text: req.body.text},
       { 
        returnDocument: 'after',
        runValidators: true,

    })

    res.status(200).json(updatedGoal)
})

// @desc Delete goals
// @route DELETE /api/goals/:id
// @access Private

const deleteGoal = asyncHandler(async (
    req: Request<GoalParams>, 
    res: Response
) => {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
        res.status(404)
        throw new Error('Goal not found')
    }

    // Make sure the logged in user matches the goal user
    if (goal.user.toString() !== req.user.id) {
        res.status(403)
        throw new Error('User not authorized')
    }

    await Goal.findByIdAndDelete(req.params.id);

    res.status(200).json({ id: req.params.id });
});

export {
    getGoals, 
    setGoal,
    updateGoal,
    deleteGoal,
}