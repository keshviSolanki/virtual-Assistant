import genToken from "../config/token.js";
import User from "../models/userModel.js";
import bcrypt from "bcryptjs";

/* =========================================================
   SIGNUP CONTROLLER
========================================================= */
export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 🔎 check if email already exists
    const existEmail = await User.findOne({ email });
    if (existEmail) {
      return res.status(400).json({ message: "email already existed!" });
    }

    // 🔐 password validation (basic rule)
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "password must be 6 characters needed!" });
    }

    // 🔒 hash password before saving (IMPORTANT SECURITY STEP)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 👤 create new user in database
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // 🎟 generate JWT token for login session
    const token = await genToken(user._id);

    // 🍪 store token in cookie (IMPORTANT: httpOnly typo fixed)
    res.cookie("token", token, {
      httpOnly: true, // ❌ fixed typo (was httOnly)
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      secure: true,
      sameSite: "none", // set true in production (HTTPS)
      path: "/",
    });

    /* ⚠️ SECURITY NOTE:
       Never send password back to frontend
    */
    const safeUser = {
      _id: user._id,
      name: user.name,
      email: user.email,
    };

    return res.status(201).json({
      message: "signup successful",
      user: safeUser,
    });
  } catch (error) {
    return res.status(500).json({
      message: `sign up error: ${error.message}`,
    });
  }
};

/* =========================================================
   LOGIN CONTROLLER
========================================================= */
export const login = async (req, res) => {
  try {
    // 📥 user input
    const { email, password } = req.body;

    // 🔍 find user by email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "user not existed!" });
    }

    // 🔐 compare password with hashed password
    const isMatchPass = await bcrypt.compare(password, user.password);

    if (!isMatchPass) {
      return res.status(400).json({ message: "incorrect password" });
    }

    // 🎟 generate JWT token
    const token = await genToken(user._id);

    // 🍪 store token in cookie
    res.cookie("token", token, {
      httpOnly: true, // ❌ fixed typo
      maxAge: 7 * 24 * 60 * 60 * 1000,
       secure: true,
      sameSite:"none", // set true in production (HTTPS)
      path: "/",
    });

    /* ⚠️ SECURITY NOTE:
       Never return full user (password leak risk)
    */
    const safeUser = {
      _id: user._id,
      name: user.name,
      email: user.email,
      assistantName: user.assistantName,
      assistantImg: user.assistantImg,
    };

    return res.status(200).json({
      message: "login successful",
      user: safeUser,
    });
  } catch (error) {
    return res.status(500).json({
      message: `login error: ${error.message}`,
    });
  }
};

/* =========================================================
   LOGOUT CONTROLLER
========================================================= */
export const logOut = async (req, res) => {
  console.log("🔥 LOGOUT CONTROLLER CALLED");
  try {
    // 🍪 remove cookie (logout user)
    // res.clearCookie("token");
    res.clearCookie("token", {
      httpOnly: true,
      secure: true,
      sameSite: "none", // set true in production (HTTPS) // Required for cross-origin cookies (if frontend/backend URLs differ)
      path: "/",
    });

    return res.status(200).json({
      message: "logout successful",
    });
  } catch (error) {
    return res.status(500).json({
      message: `logout error: ${error.message}`,
    });
  }
};
