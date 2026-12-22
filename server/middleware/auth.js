import { verifyToken } from "../utils/jwt.js";

export async function protect(req, res, next) {
    try{
        let token;
        if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
            token = req.headers.authorization.split(" ")[1]; //extract tokeen part
        }

        if(!token){
            return res.status(401).json({
                success:false,
                error:"Not authorized, no token"
            })
        }

        //now verifyu the token
        try{
            const decode = verifyToken(token);
            console.log('decoded token:', decode);
            req.user = decode; // Attach the decoded user information to the request object
            next(); // Proceed to the next middleware or route handler
        }catch(error){
            return res.status(401).json({
                success:false,
                error:"Not authorized, invalid token"
            })
        }

    }catch(error){
        next(error); // Pass any unexpected errors to the error handling middleware
    }
}
