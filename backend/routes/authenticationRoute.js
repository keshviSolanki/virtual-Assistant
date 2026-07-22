import express from "express";
import { login, logOut, signup } from "../controller/authentication.js";

const authenticationRouter = express.Router();

authenticationRouter.post("/signup", signup);

authenticationRouter.post("/login", login);

authenticationRouter.get("/logout", logOut);

export default authenticationRouter;
