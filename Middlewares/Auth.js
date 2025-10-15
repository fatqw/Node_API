import { User } from "../Models/user.js";
import cookieParser from "cookie-parser"; 
import jwt from "jsonwebtoken"; 
export const IsAuthenticated = async (req, res, next) => {
    
    const JWT_SECRET = "this_is_a_very_strong_secret_key_for_jwt_2024_1234567890!";

    const { token } = req.cookies;
    console.log("Token:", token);
    
    if (!token) {
        return res.status(404).json({ 
            success: false,
            message: "Login First",
        });
    }
         
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = await User.findById(decoded._id);
    
    
    next();
}; 