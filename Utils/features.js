import jwt from "jsonwebtoken";
export const sentCookie = (user,res,message,statusCode)=>{   
     const JWT_SECRET = "this_is_a_very_strong_secret_key_for_jwt_2024_1234567890!";
   const token = jwt.sign({ _id: user._id }, JWT_SECRET);

        res
        .status(statusCode)
        .cookie("token", token, {
            httpOnly: true,
            maxAge: 15 * 60 * 1000,
            sameSite:process.env.NODE_ENV==="developmentd" ? "lax" : "none" ,
            secure:process.env.NODE_ENV==="developmentd" ? true : false ,
        })
        .json({
            success: true,
            message,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })
    
    }