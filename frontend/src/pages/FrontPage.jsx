import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { UserDataContext } from "../context/UserContext";
import {
  Bot,
  Mic,
  Brain,
  Globe,
  User,
  Code,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: <Mic size={30} />,
    title: "Voice Commands",
    desc: "Control your assistant completely through voice.",
  },
  {
    icon: <Brain size={30} />,
    title: "AI Intelligence",
    desc: "Powered by Gemini AI for smart conversations.",
  },
  {
    icon: <Globe size={30} />,
    title: "Open Websites",
    desc: "Launch YouTube, Google and other platforms instantly.",
  },
  {
    icon: <User size={30} />,
    title: "Personalized Assistant",
    desc: "Customize name, voice and behavior.",
  },
];

const techStack = [
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "Gemini AI",
  "Web Speech API",
  "JWT",
  "Tailwind CSS",
];

function FrontPage() {
  const navigate = useNavigate();
  const { userData } = useContext(UserDataContext);
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* HERO */}
      <section className="relative px-6 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="bg-white/10 px-4 py-2 rounded-full text-sm">
              Next Generation AI Assistant
            </span>

            <h1 className="text-5xl lg:text-7xl font-bold mt-6 leading-tight">
              Meet
              <span className="text-blue-500"> Tina AI </span>
              Your Personal Virtual Assistant
            </h1>

            <p className="text-gray-400 mt-6 text-lg">
              Create your own intelligent AI assistant with voice commands, wake
              word activation, smart responses, website automation and
              personalized settings.
            </p>

            <div className="flex gap-4 mt-8">
              {userData ? (
                <button
                  onClick={() => navigate("/customize")}
                  className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl flex items-center gap-2"
                >
                  Get Started
                  <ArrowRight size={18} />
                </button>
              ) : (
                <>
                  <button
                    onClick={() => navigate("/signin")}
                    className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl"
                  >
                    Sign In
                  </button>

                  <button
                    onClick={() => navigate("/signup")}
                    className="border border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 px-6 py-3 rounded-xl"
                  >
                    Sign Up
                  </button>
                </>
              )}

              {/* <button
                onClick={() => navigate("/signin")}
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl flex items-center gap-2"
              >
                Get Started
                <ArrowRight size={18} />
              </button> */}

              {/* <button
                onClick={() => navigate("/signup")}
                className="border border-white/20 px-6 py-3 rounded-xl"
              >
                Sign Up
              </button> */}

              {/* <button
                onClick={() => navigate("/signin")}
                className="px-5 py-2 rounded-xl border border-white/20 hover:bg-white/10 transition"
              >
                Sign In
              </button> */}

              <button
                onClick={() => navigate("/learn-more")}
                className="border border-white/20 px-6 py-3 rounded-xl"
              >
                Learn More
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500 blur-[120px] opacity-40"></div>

              <div className="w-80 h-80 rounded-full border border-blue-500/40 bg-white/5 backdrop-blur-md flex items-center justify-center">
                <Bot size={140} className="text-blue-500" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 lg:px-20 py-20">
        <h2 className="text-center text-4xl font-bold mb-16">Smart Features</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="bg-white/5 border border-white/10 p-6 rounded-3xl"
            >
              <div className="text-blue-500">{item.icon}</div>
              <h3 className="text-xl font-semibold mt-4">{item.title}</h3>
              <p className="text-gray-400 mt-3">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TECH STACK */}
      <section className="px-6 lg:px-20 py-20">
        <h2 className="text-center text-4xl font-bold mb-16">
          Technology Stack
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          {techStack.map((tech, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1 }}
              className="bg-blue-500/10 border border-blue-500/30 px-6 py-3 rounded-full"
            >
              {tech}
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 lg:px-20 py-20">
        <h2 className="text-center text-4xl font-bold mb-16">How It Works</h2>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            "Create Account",
            "Customize Assistant",
            "Activate Voice",
            "Enjoy AI Help",
          ].map((step, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 p-8 rounded-3xl text-center border border-white/10"
            >
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                {i + 1}
              </div>

              <h3 className="font-semibold text-lg">{step}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DEVELOPER */}
      <section className="px-6 lg:px-20 py-20">
        <div className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-3xl p-10">
          <div className="flex items-center gap-3">
            <Code className="text-blue-500" />
            <h2 className="text-3xl font-bold">About Developer</h2>
          </div>

          <p className="text-gray-400 mt-6 text-lg">
            Hi, I'm keshvi Solanki, a BE Information Technology student and MERN
            Stack Developer passionate about Artificial Intelligence, Web
            Development and creating intelligent software solutions.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <div className="bg-black/40 p-6 rounded-2xl">
              <h3 className="text-3xl font-bold text-blue-500">MERN</h3>
              <p>Full Stack Development</p>
            </div>

            <div className="bg-black/40 p-6 rounded-2xl">
              <h3 className="text-3xl font-bold text-blue-500">AI</h3>
              <p>Virtual Assistant</p>
            </div>

            <div className="bg-black/40 p-6 rounded-2xl">
              <h3 className="text-3xl font-bold text-blue-500">GTU</h3>
              <p>BE Information Technology</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 text-center text-gray-500">
        <Sparkles className="mx-auto mb-4" />
        Tina AI © 2026 | Developed by keshvi Solanki
      </footer>
    </div>
  );
}

export default FrontPage;
