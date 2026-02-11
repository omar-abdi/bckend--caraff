import User from "../models/Usermodal.js";
import bcryptjs from "bcryptjs"

export const userSignUp = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "email and password are required"
    });
  }
 

  try {
     const user = await User.findOne({ email });
    if (user) {
      return res.status(409).json({
        message: "User already exists"
      });
    }

    const hashPaswor = await bcryptjs.hash(password , 10)
    const newUser = await User.create({
      email,
      password: hashPaswor
    });

    return res.status(201).json({
      message: "User registered successfully",
      data: newUser
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error"
    });
  }
};
export const SignIn = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "email and password are required"
    });
  }

  try {
    //  Raadi user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "This account is not found"
      });
    }

    // 2Hubi password
    const isMatch = await bcryptjs.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials"
      });
    }

    // 3 Ka saar password response-ka
    user.password = undefined;

    // 4Success
    return res.status(200).json({
      message: "Success login",
      data: user
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Server error"
    });
  }
};



