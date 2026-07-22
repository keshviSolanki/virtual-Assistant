import React, { useContext, useState } from "react";
import bg from "../assets/sign-up-bg.jpg";
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { UserDataContext } from "../context/UserContext.jsx";
import { motion } from "motion/react";
import { Bot } from "lucide-react";
import axios from "axios";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { serverUrl, userData, setUserData } = useContext(UserDataContext);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/authentication/login`,
        { email, password },
        { withCredentials: true },
      );

      setLoading(false);
      navigate("/");
      setUserData(result.data.user);
    } catch (error) {
      console.log("Error:", error);
      console.log("Response:", error.response?.data);
      setError(error.response?.data?.message || "Something went wrong");
      setLoading(false);
      setUserData(null);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center overflow-hidden relative bg-black"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

      {/* Glow Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 blur-[140px] rounded-full" />
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 blur-[140px] rounded-full" />

      <div className="relative z-10 max-w-7xl w-full px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden lg:block"
        >
          <span className="bg-white/10 px-4 py-2 rounded-full text-sm text-white">
            AI Powered Assistant
          </span>

          <h1 className="text-6xl font-bold text-white mt-6 leading-tight">
            Welcome Back to
            <span className="text-blue-500"> Tina AI</span>
          </h1>

          <p className="text-gray-400 text-lg mt-6 max-w-lg">
            Sign in to access your personalized virtual assistant, voice
            commands, AI conversations and smart automation.
          </p>

          {/* Animated Orb */}
          <motion.div
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            className="mt-12"
          >
            <div className="relative w-64 h-64">
              <div className="absolute inset-0 bg-blue-500 blur-[100px] opacity-40 rounded-full" />

              <div
                className="w-full h-full rounded-full
                         border border-blue-500/40
                         bg-white/5 backdrop-blur-md
                         flex items-center justify-center"
              >
                <Bot size={120} className="text-blue-500" />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE LOGIN CARD */}
        <motion.form
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          onSubmit={handleSignIn}
          className="w-full max-w-md mx-auto
                   bg-white/5 border border-white/10
                   backdrop-blur-xl rounded-3xl
                   p-8 shadow-2xl"
        >
          <h2 className="text-3xl font-bold text-white text-center">Sign In</h2>

          <p className="text-gray-400 text-center mt-2 mb-8">
            Continue your AI journey
          </p>

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-14 bg-black/40
                     border border-white/10
                     rounded-xl px-4 text-white
                     focus:border-blue-500
                     outline-none transition mb-5"
          />

          {/* PASSWORD */}
          <div className="relative mb-3">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-14 bg-black/40
                       border border-white/10
                       rounded-xl px-4 pr-12
                       text-white focus:border-blue-500
                       outline-none transition"
            />

            {!showPassword ? (
              <IoMdEye
                onClick={() => setShowPassword(true)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
              />
            ) : (
              <IoMdEyeOff
                onClick={() => setShowPassword(false)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
              />
            )}
          </div>

          {error && <p className="text-red-400 text-sm mb-2">{error}</p>}

          {/* BUTTON */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            className="w-full h-14 mt-6
                     bg-blue-600 hover:bg-blue-700
                     rounded-xl text-white
                     font-semibold transition"
          >
            {loading ? "Signing In..." : "Sign In"}
          </motion.button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="h-px bg-white/10 flex-1" />
            <span className="text-gray-500 text-sm">or</span>
            <div className="h-px bg-white/10 flex-1" />
          </div>

          {/* SIGNUP */}
          <p className="text-center text-gray-400">
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-blue-400 cursor-pointer hover:text-blue-300"
            >
              Create Account
            </span>
          </p>
        </motion.form>
      </div>
    </div>
  );
};

export default SignIn;

// return (
//   <div
//     className="w-full h-screen flex items-center justify-center relative"
//     style={{
//       backgroundImage: `url(${bg})`,
//       backgroundSize: "cover",
//       backgroundPosition: "center",
//     }}
//   >
//     {/* DARK OVERLAY FOR MODERN SaaS LOOK */}
//     <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

//     {/* FORM CARD */}
//     <form
//       className="relative z-10 w-[92%] max-w-[520px]
//                bg-[#0b0f19]/90 border border-white/10
//                backdrop-blur-xl rounded-2xl p-8 shadow-2xl
//                flex flex-col items-center"
//       onSubmit={handleSignIn}
//     >
//       {/* TITLE */}
//       <h1 className="text-white text-3xl font-semibold mb-10 text-center">
//         Sign in to <span className="text-blue-400">Virtual Assistant</span>
//       </h1>

//       {/* EMAIL */}
//       <input
//         type="email"
//         placeholder="Enter your email"
//         className="w-full h-[55px] bg-[#0a0a0a]
//                  border border-white/10 rounded-xl px-4
//                  text-white placeholder-gray-500 outline-none
//                  focus:border-blue-500 transition mb-5"
//         onChange={(e) => setEmail(e.target.value)}
//         value={email}
//       />

//       {/* PASSWORD */}
//       <div className="w-full h-[55px] relative mb-3">
//         <input
//           type={showPassword ? "text" : "password"}
//           placeholder="Enter password"
//           className="w-full h-full bg-[#0a0a0a]
//                    border border-white/10 rounded-xl px-4 pr-12
//                    text-white placeholder-gray-500 outline-none
//                    focus:border-blue-500 transition"
//           onChange={(e) => setPassword(e.target.value)}
//           value={password}
//         />

//         {/* EYE ICONS (UNCHANGED LOGIC) */}
//         {!showPassword ? (
//           <IoMdEye
//             className="cursor-pointer absolute top-1/2 -translate-y-1/2 right-4 text-gray-400 hover:text-white transition"
//             onClick={() => setShowPassword(true)}
//           />
//         ) : (
//           <IoMdEyeOff
//             className="cursor-pointer absolute top-1/2 -translate-y-1/2 right-4 text-gray-400 hover:text-white transition"
//             onClick={() => setShowPassword(false)}
//           />
//         )}
//       </div>

//       {/* ERROR */}
//       {error && <p className="text-red-400 text-sm mt-3 mb-2">*{error}</p>}

//       {/* BUTTON */}
//       <button
//         disabled={loading}
//         className="w-full h-[52px] bg-blue-600 hover:bg-blue-700
//                  text-white font-semibold rounded-xl mt-6
//                  transition-all duration-300 hover:scale-[1.02]
//                  shadow-lg disabled:opacity-60"
//       >
//         {loading ? "Loading..." : "Sign In"}
//       </button>

//       {/* SIGNUP LINK */}
//       <p className="text-gray-400 mt-8 text-sm text-center">
//         Don’t have an account?{" "}
//         <span
//           className="text-blue-400 cursor-pointer hover:underline"
//           onClick={() => navigate("/signup")}
//         >
//           Sign Up
//         </span>
//       </p>
//     </form>

//     {/* GLOW EFFECT */}
//     <div className="absolute w-[300px] h-[300px] bg-blue-500/10 blur-[140px] rounded-full" />
//   </div>
// );
