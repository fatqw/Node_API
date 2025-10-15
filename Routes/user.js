
import express from "express";
import{ IsAuthenticated } from "../Middlewares/Auth.js";
import { LogOut, Register, GetMyProfile, Login } from "../Controllers/user.js";
const router = express.Router();


router.post("/login", Login);
router.post("/register", Register);
router.get("/logout",IsAuthenticated, LogOut);
router.get("/me", IsAuthenticated,GetMyProfile);

export default router;