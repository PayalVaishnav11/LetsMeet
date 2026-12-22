import express from "express";
import {body,validationResult} from "express-validator";
import { getMe, loginUser, registerUser } from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// validation middleware 
const handleValidationError = (req,res,next)=>{
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({
            success:false,
            message: errors.array().map(err=>err.msg).join(", ")
        });
    }
    next();
}

// Post /api/auth/register
router.post(
    "/register",
    [
     body("name")
        .trim()
        .notEmpty()
        .withMessage("Name is required")
        .isLength({ min: 2, max: 50 })
        .withMessage("Name must be between 2 and 50 characters"),

     body("email")
        .trim()
        .isEmail()
        .withMessage("Enter a valid email address")
        .normalizeEmail(),

     body('password')
        .isLength({min:6})
        .withMessage("Password should be at least 6 characters long")
    ], 
    handleValidationError,
    registerUser 
);

// Post /api/auth/login
router.post(
    "/login",
    [
        body('email')
            .trim()
            .isEmail()
            .withMessage("Please enter a valid email address")
            .normalizeEmail(),

        body('password')        
            .notEmpty()
            .withMessage("Password is required")
    ],
    handleValidationError,
    loginUser
);

// Get /api/auth/me

router.get(
    "/me",
    protect, // Use the protect middleware to ensure the user is authenticated
    getMe
)

export default router;

