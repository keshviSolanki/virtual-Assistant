// id pr thi user ni details kadhva --- get current user route

import { response } from "express";
import uploadOnCloudinary from "../config/clodinary.js";
import geminiResponse from "../gemini.js";
import User from "../models/userModel.js";
import moment from "moment";

// Get Current User
export const getCurrentUser = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(400).json({
        message: "user not found",
      });
    }

    return res.status(200).json(user);
  } catch (error) {
    return res.status(400).json({
      message: "get current user error",
    });
  }
};

// Update Assistant
export const updateAssistant = async (req, res) => {
  try {
    const { assistantName, imageUrl } = req.body;
    let assistantImg;

    if (req.file) {
      assistantImg = await uploadOnCloudinary(req.file.path);
    } else {
      assistantImg = imageUrl;
    }

    const currentUser = await User.findByIdAndUpdate(
      req.userId,
      {
        assistantName,
        assistantImg,
      },
      { new: true },
    ).select("-password");

    return res.status(200).json(currentUser);
  } catch (error) {
    console.log(error);

    return res.status(400).json({
      message: "update assistant error",
    });
  }
};

// gemini controller
export const askToAssistant = async (req, res) => {
  try {
    const { command } = req.body;

    if (!command) {
      return res.status(400).json({
        response: "No command received",
      });
    }

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(400).json({
        response: "User not found",
      });
    }

    const today = moment().format("YYYY-MM-DD");
    const savedDate = moment(user.lastQuestionDate).format("YYYY-MM-DD");

    if (today !== savedDate) {
      user.dailyQuestions = 0;
      user.lastQuestionDate = new Date();
    }
    if (user.dailyQuestions >= 20) {
      return res.status(429).json({
        type: "limit-reached",
        response:
          "You have reached today's limit of 20 AI questions. Please try again tomorrow.",
      });
    }

    // Save history
    user.history.push(command);
    await user.save();

    const userName = user.name;
    const assistantName = user.assistantName;

    const result = await geminiResponse(command, assistantName, userName);

    if (!result) {
      return res.status(500).json({
        response: "Gemini API failed",
      });
    }

    // Increase today's question count
    user.dailyQuestions += 1;
    await user.save();

    const questionsLeft = 20 - user.dailyQuestions;

    const jsonMatch = result.match(/{[\s\S]*}/);

    if (!jsonMatch) {
      return res.status(200).json({
        type: "general",
        userInput: command,
        response: result,
      });
    }

    const gemResult = JSON.parse(jsonMatch[0]);
    console.log(gemResult);
    const type = gemResult.type;

    switch (type) {
      case "get-date":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `current date is ${moment().format("YYYY-MM-DD")}`,
        });
      case "get-time":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `current time is ${moment().format("hh:mm A")}`,
        });
      case "get-day":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `today is ${moment().format("dddd")}`,
        });
      case "get-month":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `today is ${moment().format("MMMM")}`,
        });
      case "return_to_app":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: "Going back to your app",
        });
      case "google-search":
      case "youtube-search":
      case "youtube-play":
      case "general":
      case "calculator-open":
      case "instagram-open":
      case "facebook-open":
      case "weather-show":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: gemResult.response,
          questionsLeft,
        });

      default:
        return res
          .status(400)
          .json({ response: "I didn't understand that command." });
    }
  } catch (error) {
    return res.status(500).json({ response: "ask assistant error" });
  }
};
