import User from "../model/userModel.js";
import { generateToken } from "../utils/jwt.js";

export async function registerUser(req, res, next){
    try {
        const { name, email, password } = req.body;
        
        // Check if user already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({ 
                success: false,
                message: "User already exists" 
            });
        }

        // create a new user
        const newUser = await User.create({
            name,
            email,
            password
        }); 

        // generate JWT token
        const token = generateToken(newUser._id);

        return res.status(201).json({
            success: true,
            data:{
                user:{
                    id:newUser._id,
                    name:newUser.name,
                    email:newUser.email
                },
                token
            },
            message: "User registered successfully"
        });
    }catch(error){
        next(error); // Pass the error to the error handler middleware
    }
}

export async function loginUser(req, res, next){
    try{
        const { email, password } = req.body;

        const user = await User.findOne({ email }).select("+password");
        if(!user){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            });
        }

        const isPasswordValid = await user.comparePassword(password);
        if(!isPasswordValid){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            });
        }

        // generate JWT token
        const token = generateToken(user._id);

        return res.status(200).json({
            success:true,
            data:{
                user:{
                    id:user._id,
                    name:user.name,
                    email:user.email
                },
                token
            },
            message:"User logged in successfully"
        });


    }catch(error){
        next(error); // Pass the error to the error handler middleware
    }
}

export async function getMe(req, res, next){
    try{
        const userId = req.user.id; // the id is stored in req.user.id after authentication middleware
        const user = await User.findById(userId).select("-password"); // Exclude password field from the response
        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            });
        }

        return res.status(200).json({
            success:true,
            data:{
                user:{
                    id:user._id,
                    name:user.name,
                    email:user.email
                }
            },
            message:"User profile fetched successfully"
        }); 

    }catch(error){
        next(error); // Pass the error to the error handler middleware
    }
}
