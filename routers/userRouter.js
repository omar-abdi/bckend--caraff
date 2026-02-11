import User from "../models/Usermodal.js";
import { userSignUp ,SignIn } from "../controlles/userControl.js";

import { Router } from "express";
const router = Router()

router.post("/signup" , userSignUp)
router.post("/signin" , SignIn)

export default router
