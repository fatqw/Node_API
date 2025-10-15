import {User} from "../Models/user.js";
import bcrypt from "bcrypt";
import { sentCookie } from "../Utils/features.js";
import e from "express";

export const Register = async (req, res,next) => {
    
      try {
          console.log("Register function called with data:", req.body)
        const { name, email, password } = req.body;
        const existingUser = await User.findOne({ email }); 
        if (existingUser)   return next(new ErrorHandler("User already exists",400));
       
        const hashedPassword = await bcrypt.hash(password, 10);
        console.log("hashedPassword");
        
        const newUser = await User.create({  name,  email, password: hashedPassword  });
        console.log("User created successfully with ID:", newUser._id);
       sentCookie(newUser,res,"Registered successfully",201);
      } catch (error) {
        next(error)
      }
                                             
};
export const Login = async (req, res,next) => {
  try {
     const { name, email, password } = req.body;
        const user = await User.findOne({ email }).select("+password"); 
      if (!user)   return next(new ErrorHandler("Invalid Email",400));  
       const isMatch=await bcrypt.compare(password,user.password)
     if (!isMatch)   return next(new ErrorHandler("Invalid Email",400));
        
   sentCookie(user,res,`Welcome  back, ${user.name}`,200)
   console.log("User Login Successfully");
  } catch (error) {
    next(error)
  }
};


export const GetMyProfile = (req, res, next) => {
    try {
        if (!req.user) {
            return next(new ErrorHandler("User not found", 404)); 
        }
        
        res.status(200).json({
            success: true,
            message: "Profile retrieved successfully",
            user: {
                id: req.user._id,
                name: req.user.name,
                email: req.user.email,
              
            }
        });
        
    } catch (error) {
        next(new ErrorHandler("Internal server error", 500));
    }
};
export const LogOut = async (req, res) => {
try {
     res.status(200).cookie("token","",
      {
        expires:new Date(Date.now()),
        sameSite:process.env.NODE_ENV==="developmentd" ? "lax" : "none" ,
        secure:process.env.NODE_ENV==="developmentd" ? false : true ,
      }).json({
            success: true,
            message:"You Are Successfully LogOut",
            user:req.user
        })
} catch (error) {
    next(new ErrorHandler("Error Occur", 404)); 
}
};

