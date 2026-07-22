import expres from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authenticationRouter from "./routes/authenticationRoute.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import userRouter from "./routes/userRoute.js";
import geminiResponse from "./gemini.js";
dotenv.config(); // .env file mathi load environment variables(data) load karava

const app = expres(); // express ni badhi j vastu method aa te badhu app thi access kri use kri saksu

app.use(
  cors({
    origin: "https://virtual-assistant-kesh.onrender.com", // kyathi request aavi chhe
    credentials: true,
  }),
);

const PORT = process.env.PORT || 8000;
app.use(expres.json()); //json formate ma aavse data
app.use(cookieParser());

app.use("/api/authentication", authenticationRouter); //authentication vala ma aagl aa lagi jse
app.use("/api/user", userRouter);

app.get("/", (req, res) => {
  res.send("hello");
});

app.listen(PORT, () => {
  connectDB();
  console.log("server is listing you on port 8080 || 8000");
});
