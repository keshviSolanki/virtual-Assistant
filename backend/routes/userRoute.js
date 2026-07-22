import express from "express";
import {
  askToAssistant,
  getCurrentUser,
  updateAssistant,
} from "../controller/userController.js";
import isAuthentication from "../middlewares/isAuthenticate.js";
import upload from "../middlewares/multer.js";

const userRouter = express.Router();

userRouter.get("/current", isAuthentication, getCurrentUser);

userRouter.post(
  "/update",
  isAuthentication,
  upload.single("assistantImg"),
  updateAssistant,
);

userRouter.post("/asktoassistant", isAuthentication, askToAssistant);

userRouter.post("/extension-ask", askToAssistant);
export default userRouter;
