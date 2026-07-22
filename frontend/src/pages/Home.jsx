import React, { useContext, useEffect, useRef, useState } from "react";
import { UserDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "motion/react";
import aiGif from "../assets/ai-gif.gif";
import userGif from "../assets/user-gif.gif";

function Home() {
  const { userData, serverUrl, setUserData, getGeminiResponse } =
    useContext(UserDataContext);

  const navigate = useNavigate();

  const [userText, setUserText] = useState("");
  const [aiText, setAiText] = useState("");
  const [listening, setListening] = useState(false);
  const [limitReached, setLimitReached] = useState(false); /////////////////

  const recognitionRef = useRef(null);
  const isSpeakingRef = useRef(false);
  const isRecognizingRef = useRef(false);
  const isProcessingRef = useRef(false);
  const synth = window.speechSynthesis;

  // =============================
  // 🌐 APP ROUTES
  // =============================
  const APP_ROUTES = {
    youtube: "https://www.youtube.com",
    instagram: "https://www.instagram.com",
    whatsapp: "https://web.whatsapp.com",
    facebook: "https://www.facebook.com",
    google: "https://www.google.com",
  };

  const openApp = (app) => {
    const url = APP_ROUTES[app];
    if (url) window.open(url, "_blank");
    else console.log("App not found:", app);
  };

  // =============================
  // 🔓 Logout
  // =============================
  const handlelogOut = async () => {
    try {
      await axios.get(`${serverUrl}/api/authentication/logout`, {
        withCredentials: true,
      });
      localStorage.removeItem("userData"); // use whatever key name you saved it under
      setUserData(null);
      navigate("/signin");
    } catch (error) {
      console.log(error);
      setUserData(null);
    }
  };

  // =============================
  // 🗣️ SPEAK FUNCTION (FIXED)
  // =============================

  const speak = (text) => {
    if (!text) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "hi-IN";
    isSpeakingRef.current = true;
    const voices = window.speechSynthesis.getVoices();
    const hindiVoice = voices.find((v) => v.lang === "hi-IN");
    if (hindiVoice) {
      utterance.voice = hindiVoice;
    }

    utterance.onend = () => {
      isSpeakingRef.current = false;

      if (!limitReached) {
        setTimeout(() => {
          startRecognition();
        }, 150);
      }
    };

    synth.cancel();
    synth.speak(utterance);
  };

  // =============================
  // 🎯 COMMAND HANDLER (FIXED + ROUTER)
  // =============================
  const handleCommand = (data) => {
    if (!data) return;

    const { type, userInput, response } = data;

    recognitionRef.current?.stop(); // 🛑 stop mic instantly

    setTimeout(() => {
      setAiText(response); // show AI FIRST
      speak(response); // then speak
    }, 100);

    const t = type?.toLowerCase();

    // 🌍 Google Search
    if (t?.includes("google_search")) {
      const query = encodeURIComponent(userInput);
      window.open(`https://www.google.com/search?q=${query}`, "_blank");
    }

    // 🧮 Calculator
    if (t?.includes("calculator")) {
      window.open("https://www.google.com/search?q=calculator", "_blank");
    }

    // 📸 Instagram
    if (t?.includes("instagram")) {
      openApp("instagram");
    }

    // 📘 Facebook
    if (t?.includes("facebook")) {
      openApp("facebook");
    }

    // 🎥 YOUTUBE FIX (ALL TYPES)
    if (t === "youtube_open" || t === "youtube_play") {
      openApp("youtube");
    }

    if (
      t?.includes("youtube") &&
      (t?.includes("open") || t?.includes("play"))
    ) {
      openApp("youtube");
    }

    if (t === "youtube-search") {
      const text = userInput.toLowerCase();

      if (
        text === "youtube" ||
        text === "open youtube" ||
        text === "youtube open"
      ) {
        openApp("youtube");
        return;
      }

      const query = encodeURIComponent(userInput);

      window.open(
        `https://www.youtube.com/results?search_query=${query}`,
        "_blank",
      );
    }

    // 💬 WhatsApp Web
    if (t?.includes("whatsapp")) {
      openApp("whatsapp");
    }

    // 🌦 Weather
    if (t?.includes("weather")) {
      window.open("https://www.google.com/search?q=weather", "_blank");
    }

    // 🏠 RETURN TO APP COMMAND ////////////////
    if (
      type?.toLowerCase()?.includes("return_to_app") ||
      type?.toLowerCase()?.includes("go_back") ||
      type?.toLowerCase()?.includes("home") ||
      type?.toLowerCase()?.includes("open_app")
    ) {
      navigate("/home");
      return;
    }
  };

  // =============================
  // 🎤 START RECOGNITION
  // =============================
  const startRecognition = () => {
    if (isSpeakingRef.current) return;
    if (isRecognizingRef.current) return;

    try {
      recognitionRef.current?.start();
      console.log("Recognition started");
    } catch (e) {
      // ignore InvalidStateError
    }
  };

  // =============================
  // 🎧 VOICE + AI SETUP
  // =============================
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.lang = "en-US";
    recognition.interimResults = false; // ⚡ ADD THIS
    recognition.maxAlternatives = 1; // ⚡ ADD THIS

    recognitionRef.current = recognition;

    let isMounted = true;

    // auto start

    setTimeout(() => {
      if (isMounted) startRecognition();
    }, 100);

    recognition.onstart = () => {
      isRecognizingRef.current = true;
      setListening(true);
    };

    recognition.onend = () => {
      isRecognizingRef.current = false;
      setListening(false);

      if (isProcessingRef.current) return;

      setTimeout(() => {
        if (!isSpeakingRef.current) {
          try {
            recognitionRef.current?.start();
            console.log("Recognition restarted");
          } catch (e) {
            // ignore InvalidStateError
          }
        }
      }, 150); // ⚡ fast restart
    };

    recognition.onerror = (event) => {
      console.log("Speech error:", event.error);

      isRecognizingRef.current = false;
      setListening(false);

      // ❌ do NOT restart on every error
      if (event.error === "aborted") return;

      if (event.error === "no-speech") return;

      setTimeout(() => {
        if (!isSpeakingRef.current && !isProcessingRef.current) {
          startRecognition();
        }
      }, 1200);
    };

    recognition.onresult = async (e) => {
      if (limitReached) {
        ////////////////////
        setAiText(
          "You have reached today's limit of 20 AI questions. Please try again tomorrow.",
        );
        return;
      }

      if (isProcessingRef.current) return;

      isProcessingRef.current = true;

      let transcript = "";

      for (let i = 0; i < e.results.length; i++) {
        transcript += e.results[i][0].transcript + " ";
      }

      const cleanText = transcript.toLowerCase().trim();

      console.log("FULL VOICE:", cleanText);

      // ⚡ FAST COMMANDS
      const quickCommands = {
        "open youtube": "https://youtube.com",
        "open facebook": "https://facebook.com",
        "open instagram": "https://instagram.com",
        "open whatsapp": "https://web.whatsapp.com",
        "open google": "https://google.com",
        "open gmail": "https://mail.google.com",
        "open github": "https://github.com",
        "open linkedin": "https://linkedin.com",

        // YOUR APP ROUTES
        "open home": "/home",
        "open customize": "/customize",
        "go home": "/home",
        "go to home": "/home",
        "go to customize": "/customize",
        customize: "/customize",
        settings: "/customize",
      };

      for (const command in quickCommands) {
        if (cleanText.includes(command)) {
          recognitionRef.current?.stop();

          const destination = quickCommands[command];

          if (destination.startsWith("http")) {
            window.open(destination, "_blank");
          } else {
            console.log("Navigating to:", destination);
            navigate(destination);
          }

          setAiText(`Opening ${command.replace("open ", "")}`);

          speak(`Opening ${command.replace("open ", "")}`);

          isProcessingRef.current = false;
          return;
        }
      }

      setAiText("");
      setUserText(cleanText);

      recognitionRef.current?.stop();
      isRecognizingRef.current = false;
      setListening(false);

      try {
        const data = await getGeminiResponse(cleanText);

        console.log("COMMAND:", data);

        handleCommand(data);
      } catch (error) {
        console.log(error);

        if (error?.response?.status === 429) {
          const msg =
            "You have reached today's limit of 20 AI questions. Please try again tomorrow.";

          setLimitReached(true);

          setAiText(msg);

          speak(msg);

          recognitionRef.current?.stop();

          isProcessingRef.current = false;

          return;
        }

        setAiText("Something went wrong.");
      }

      setTimeout(() => {
        setUserText("");
      }, 3000);

      setTimeout(() => {
        isProcessingRef.current = false;
      }, 400);
    };

    // greeting
    const greet = new SpeechSynthesisUtterance(
      `Hello ${userData?.name}, what can I help you with?`,
    );

    greet.lang = "hi-IN";

    isSpeakingRef.current = true;

    greet.onend = () => {
      isSpeakingRef.current = false;
      setTimeout(() => {
        startRecognition();
      }, 800); // mic starts AFTER greeting
    };

    window.speechSynthesis.speak(greet);
    return () => {
      setTimeout(() => {
        recognition.stop();
      }, 1500);
      speechSynthesis.cancel();
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen lg:h-screen w-full bg-[#03050a] flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden relative font-sans text-slate-200 selection:bg-blue-500/30"
    >
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none flex justify-center items-center">
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.15, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-blue-600/20 blur-[150px] rounded-full mix-blend-screen"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.08, 0.12, 0.08] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-purple-600/20 blur-[150px] rounded-full mix-blend-screen"
        />
      </div>

      {/* LEFT SIDEBAR: History & Controls */}
      <motion.aside
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full lg:w-[320px] h-auto lg:h-full shrink-0 flex flex-col z-10 border-b lg:border-b-0 lg:border-r border-white/[0.05] bg-white/[0.01] backdrop-blur-3xl"
      >
        <div className="p-6 lg:p-8 border-b border-white/[0.05] flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
          <h1 className="text-white text-sm font-mono tracking-widest uppercase font-semibold">
            Neural History
          </h1>
        </div>

        <div className="flex-1 overflow-y-auto p-4 lg:p-6 flex flex-col gap-3 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {userData?.history?.length > 0 ? (
            userData.history.map((his, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02, x: 4 }}
                className="text-slate-300 text-sm px-4 py-4 rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/[0.03] hover:border-white/10 cursor-pointer transition-colors shadow-sm leading-relaxed"
              >
                {his}
              </motion.div>
            ))
          ) : (
            <div className="text-slate-500 text-sm text-center mt-10 font-medium">
              No conversation history yet.
            </div>
          )}
        </div>

        <div className="p-6 border-t border-white/[0.05] flex flex-col gap-3 bg-black/20">
          <button
            onClick={() => navigate("/customize")}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold tracking-wide transition-all shadow-[0_0_20px_rgba(79,70,229,0.2)] hover:shadow-[0_0_30px_rgba(79,70,229,0.4)] hover:scale-[1.02] active:scale-[0.98]"
          >
            Customize Assistant
          </button>

          <button
            onClick={handlelogOut}
            className="w-full py-4 rounded-2xl bg-white/[0.03] hover:bg-red-500/10 border border-white/[0.05] hover:border-red-500/30 text-slate-300 hover:text-red-400 font-semibold tracking-wide transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Terminate Session
          </button>
        </div>
      </motion.aside>

      {/* MAIN CENTER: Assistant Interface */}
      <main className="flex-1 relative z-10 flex flex-col items-center justify-center p-6 lg:p-10 min-h-[60vh]">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center w-full max-w-4xl relative"
        >
          {/* Avatar Container */}
          <div className="relative group mb-10 mt-10 lg:mt-0">
            <div className="absolute inset-0 bg-blue-500/30 blur-[60px] rounded-full group-hover:bg-blue-400/40 transition-colors duration-700" />
            <div className="relative w-[220px] h-[300px] lg:w-[260px] lg:h-[340px] rounded-[3rem] overflow-hidden bg-white/5 backdrop-blur-2xl border border-white/10 p-2 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              <img
                src={userData?.assistantImg}
                alt="Assistant Avatar"
                className="w-full h-full object-cover rounded-[2.5rem]"
              />
            </div>
          </div>

          <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 text-center">
            Hey, I'm
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 ml-3">
              {userData?.assistantName}
            </span>
          </h1>

          <motion.div
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20"
          >
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-green-400 text-xs font-mono tracking-widest uppercase font-medium">
              System Online • Awaiting {userData?.name}
            </span>
          </motion.div>

          {limitReached && (
            <div className="mt-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center max-w-md">
              You have reached today's limit of 20 AI questions. Please try
              again tomorrow.
            </div>
          )}

          {/* Voice Activity Indicator */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="mt-10 p-4 rounded-full bg-white/[0.02] backdrop-blur-xl border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.02)] flex items-center justify-center min-h-[100px] min-w-[100px]"
          >
            <img
              src={!aiText ? userGif : aiGif}
              alt="Voice Status"
              className="w-[100px] h-[100px] rounded-full object-cover border border-blue-500/40 shadow-[0_0_30px_rgba(59,130,246,0.5)] mix-blend-screen"
            />
          </motion.div>
        </motion.div>

        {/* Floating Conversation Box */}
        <AnimatePresence>
          {(userText || aiText) && (
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-6 w-full max-w-2xl px-6 flex flex-col gap-4 z-50"
            >
              {userText && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="self-end max-w-[85%] bg-blue-600/20 backdrop-blur-xl border border-blue-500/30 px-6 py-4 rounded-3xl rounded-tr-sm text-white shadow-[0_10px_40px_rgba(37,99,235,0.15)]"
                >
                  <span className="text-blue-400 text-[10px] font-mono uppercase tracking-widest mb-1.5 block opacity-80">
                    You
                  </span>
                  <p className="text-sm md:text-base leading-relaxed">
                    {userText}
                  </p>
                </motion.div>
              )}

              {aiText && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="self-start max-w-[85%] bg-purple-600/20 backdrop-blur-xl border border-purple-500/30 px-6 py-4 rounded-3xl rounded-tl-sm text-white shadow-[0_10px_40px_rgba(147,51,234,0.15)]"
                >
                  <span className="text-purple-400 text-[10px] font-mono uppercase tracking-widest mb-1.5 block opacity-80">
                    {userData?.assistantName}
                  </span>
                  <p className="text-sm md:text-base leading-relaxed">
                    {aiText}
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* RIGHT SIDEBAR: Dashboard Widgets */}
      <motion.aside
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full lg:w-[340px] h-auto lg:h-full shrink-0 flex flex-col z-10 border-t lg:border-t-0 lg:border-l border-white/[0.05] bg-white/[0.01] backdrop-blur-3xl p-6 lg:p-8 gap-6"
      >
        <div className="p-6 rounded-[2rem] bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[40px] rounded-full group-hover:bg-blue-500/20 transition-colors" />
          <h2 className="text-2xl text-white font-bold tracking-tight mb-2 relative z-10">
            Hello, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              {userData?.name || "User"} 👋
            </span>
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed relative z-10">
            Your personal AI intelligence environment is ready and listening.
          </p>
        </div>

        {/* <div>
          <h3 className="text-xs font-mono text-slate-500 tracking-widest uppercase mb-4 ml-2">
            Quick Modules
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              "💡 Ideas",
              "🚀 Projects",
              "📚 Study Help",
              "⚙️ Settings",
              "🎤 Voice",
              "🤖 AI Tools",
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-4 rounded-2xl bg-white/[0.02] hover:bg-white/[0.06] backdrop-blur-md border border-white/5 text-slate-300 hover:text-white text-sm font-medium flex items-center justify-center text-center cursor-pointer transition-all shadow-lg hover:shadow-[0_10px_20px_rgba(0,0,0,0.2)] hover:border-white/20"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div> */}
      </motion.aside>
    </motion.div>
  );
}

export default Home;
