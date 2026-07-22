// import jwt from "jsonwebtoken";

// const isAuthenticate = (req, res, next) => {
//   try {
//     const token = req.cookies?.token;

//     if (!token) {
//       return res.status(401).json({ message: "token not found" });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     req.userId = decoded.userId;

//     next();
//   } catch (error) {
//     return res.status(401).json({ message: "invalid token" });
//   }
// };

// export default isAuthenticate;

import jwt from "jsonwebtoken";

const isAuthenticate = (req, res, next) => {
  try {
    console.log("Cookies:", req.cookies);

    const token = req.cookies?.token;

    console.log("Token:", token);

    if (!token) {
      return res.status(401).json({ message: "token not found" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("Decoded:", decoded);

    req.userId = decoded.userId;

    next();
  } catch (error) {
    console.log("Auth Error:", error.message);

    return res.status(401).json({ message: "invalid token" });
  }
};

export default isAuthenticate;
