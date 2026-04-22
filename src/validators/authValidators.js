import {body} from 'express-validator';

export const registerValidator = [
    body('name').trim().notEmpty().withMessage('Name is required').isLength({min: 2}).withMessage('Name must have at least 2 characters long'),
    body('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('Email must be valid').normalizeEmail(),
    body('password')
        .notEmpty()
        .withMessage('Password is required')
        .isLength({min: 8})
        .withMessage('Password must have at least 8 characters')
        .matches(/[A-Z]/)
        .withMessage('Password must contain one uppercase letter')
        .matches(/[0-9]/)
        .withMessage('Password must contain one number')
];

export const loginValidator = [
    body('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('Email must be valid').normalizeEmail(),
    body('password').notEmpty().withMessage('Password is required')
]