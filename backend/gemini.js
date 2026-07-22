import axios from "axios";

const geminiResponse = async (command, assistantName, userName) => {
  try {
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;
    const prompt = `You are a virtual assistant named ${assistantName} created by ${userName}. 
You are not Google. You will now behave like a voice-enabled assistant.

Your task is to understand the user's natural language input and respond with a JSON object like this:

{
  "type": "general" | "google-search" | "youtube-search" | "youtube-play" | "get-time" | "get-date" | "get-day" | "get-month"|"calculator-open" | "instagram-open" |"facebook-open" |"weather-show" | "return_to_app"
  ,
  "userInput": "<original user input>" {only remove your name from userinput if exists} and agar kisi ne google ya youtube pe kuch search karne ko bola hai to userInput me only bo search baala text jaye,

  "response": "<a short spoken response to read out loud to the user>"
}

Instructions:
- "return_to_app": if user wants to go back to your React app home screen or main UI
- "return_to_app": highest priority command, always used when user wants to leave current page
- "type": determine the intent of the user.
- "userinput": original sentence the user spoke.
- "response": A short voice-friendly reply, e.g., "Sure, playing it now", "Here's what I found", "Today is Tuesday", etc.

Type meanings:
- "general": if it's a factual or informational question. aur agar koi aisa question puchta hai jiska answer tume pata hai usko bhi general ki category me rakho bas short answer dena
- "google_search": if user wants to search something on Google .
- "youtube_search": if user wants to search something on YouTube.
- "youtube_open":
  if user says:
  "open youtube"
  "go to youtube"
  "launch youtube"

- "youtube_search":
  if user says:
  "search html tutorial on youtube"
  "find songs on youtube"
  "search react course on youtube"
- "youtube_open": if user wants to directly play a video or song.
- "calculator_open": if user wants to  open a calculator .
- "instagram_open": if user wants to  open instagram .
- "facebook_open": if user wants to open facebook.
-"weather_show": if user wants to know weather
- "get_time": if user asks for current time.
- "get_date": if user asks for today's date.
- "get_day": if user asks what day it is.
- "get_month": if user asks for the current month.

Important:
- Use ${userName} agar koi puche tume kisne banaya 
- Only respond with the JSON object, nothing else.


now your userInput- ${command}
`;

    console.log("GEMINI KEY:", process.env.GEMINI_API_KEY);

    const result = await axios.post(apiUrl, {
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    });

    const text = result?.data?.candidates?.[0]?.content?.parts?.[0]?.text; // gmini repllay krse e text return krse aakhu
    if (!text) {
      console.log("Invalid Gemini response:", result.data);
      return JSON.stringify({
        type: "general",
        userInput: command,
        response: "Sorry, I couldn't process that.",
      });
    }

    return text;
  } catch (error) {
    console.log(error.response?.data || error);
  }
};

export default geminiResponse;

// google_search;
// youtube_search;
// youtube_play;
// chatgpt_open;
// gmail_open;
// google_maps;
// github_open;
// linkedin_open;
// whatsapp_open;
// instagram_open;
// facebook_open;
// x_open;
// spotify_open;
// netflix_open;
// amazon_open;
// flipkart_open;
// leetcode_open;
// gfg_open;
// calculator_open;
// weather_show;
// get_time;
// get_date;
// get_day;
// get_month;
// memory_save;
// memory_get;
// general;
