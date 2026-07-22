import React, { useContext, useState } from "react";
import bg from "../assets/sign-up-bg.jpg";
import { useNavigate } from "react-router-dom";
import { UserDataContext } from "../context/UserContext.jsx";
import axios from "axios";
import { motion } from "motion/react";
import { Bot } from "lucide-react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { serverUrl, setUserData } = useContext(UserDataContext);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await axios.post(
        `${serverUrl}/api/authentication/signup`,
        { name, email, password },
        { withCredentials: true },
      );

      setUserData(result.data);
      setLoading(false);
      navigate("/customize");
    } catch (error) {
      console.log(error);
      setError(error?.response?.data?.message || "Something went wrong");
      setLoading(false);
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
      <div className="absolute top-20 right-20 w-72 h-72 bg-blue-500/20 blur-[140px] rounded-full" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-purple-500/20 blur-[140px] rounded-full" />

      <div className="relative z-10 max-w-7xl w-full px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT SIDE FORM */}
        <motion.form
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          onSubmit={handleSignUp}
          className="w-full max-w-md mx-auto
                   bg-white/5 border border-white/10
                   backdrop-blur-xl rounded-3xl
                   p-8 shadow-2xl"
        >
          <h2 className="text-3xl font-bold text-white text-center">
            Create Account
          </h2>

          <p className="text-gray-400 text-center mt-2 mb-8">
            Build your personal AI assistant
          </p>

          {/* NAME */}
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-14 bg-black/40 border border-white/10
                     rounded-xl px-4 text-white outline-none
                     focus:border-blue-500 mb-5"
          />

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-14 bg-black/40 border border-white/10
                     rounded-xl px-4 text-white outline-none
                     focus:border-blue-500 mb-5"
          />

          {/* PASSWORD */}
          <div className="relative mb-3">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-14 bg-black/40 border border-white/10
                       rounded-xl px-4 pr-12 text-white
                       outline-none focus:border-blue-500"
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

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full h-14 mt-6
                     bg-blue-600 hover:bg-blue-700
                     rounded-xl text-white
                     font-semibold transition"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </motion.button>

          <p className="text-center text-gray-400 mt-8">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/signin")}
              className="text-blue-400 cursor-pointer hover:text-blue-300"
            >
              Sign In
            </span>
          </p>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden lg:block"
        >
          <span className="bg-white/10 px-4 py-2 rounded-full text-sm text-white">
            Personal AI Assistant
          </span>

          <h1 className="text-6xl font-bold text-white mt-6 leading-tight">
            Join
            <span className="text-blue-500"> Tina AI</span>
          </h1>

          <p className="text-gray-400 text-lg mt-6 max-w-lg">
            Create your account and experience a next-generation AI assistant
            with voice interaction, intelligent conversations, smart automation,
            and personalized features.
          </p>

          <motion.div
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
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
      </div>
    </div>
  );
};

export default SignUp;

// return (
//   <div
//     className="w-full h-screen flex items-center justify-center relative"
//     style={{
//       backgroundImage: `url(${bg})`,
//       backgroundSize: "cover",
//       backgroundPosition: "center",
//     }}
//   >
//     {/* DARK OVERLAY */}
//     <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

//     {/* FORM CARD */}
//     <form
//       className="relative z-10 w-[92%] max-w-[520px]
//                bg-[#0b0f19]/90 border border-white/10
//                backdrop-blur-xl rounded-2xl p-8 shadow-2xl
//                flex flex-col items-center"
//       onSubmit={handleSignUp}
//     >
//       {/* TITLE */}
//       <h1 className="text-white text-3xl font-semibold mb-10 text-center">
//         Register to <span className="text-blue-400">Virtual Assistant</span>
//       </h1>

//       {/* NAME */}
//       <input
//         type="text"
//         placeholder="Enter your name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         className="w-full h-[55px] mb-5 bg-[#0a0a0a]
//                  border border-white/10 rounded-xl px-4
//                  text-white placeholder-gray-500 outline-none
//                  focus:border-blue-500 transition"
//       />

//       {/* EMAIL */}
//       <input
//         type="email"
//         placeholder="Enter your email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         className="w-full h-[55px] mb-5 bg-[#0a0a0a]
//                  border border-white/10 rounded-xl px-4
//                  text-white placeholder-gray-500 outline-none
//                  focus:border-blue-500 transition"
//       />

//       {/* PASSWORD */}
//       <div className="w-full h-[55px] relative mb-3">
//         <input
//           type={showPassword ? "text" : "password"}
//           placeholder="Enter password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           className="w-full h-full bg-[#0a0a0a]
//                    border border-white/10 rounded-xl px-4 pr-12
//                    text-white placeholder-gray-500 outline-none
//                    focus:border-blue-500 transition"
//         />

//         {/* EYE ICON (LOGIC SAME) */}
//         {!showPassword ? (
//           <IoMdEye
//             onClick={() => setShowPassword(true)}
//             className="absolute top-1/2 -translate-y-1/2 right-4 text-gray-400 hover:text-white cursor-pointer transition"
//           />
//         ) : (
//           <IoMdEyeOff
//             onClick={() => setShowPassword(false)}
//             className="absolute top-1/2 -translate-y-1/2 right-4 text-gray-400 hover:text-white cursor-pointer transition"
//           />
//         )}
//       </div>

//       {/* ERROR */}
//       {error && <p className="text-red-400 text-sm mt-3 mb-2">{error}</p>}

//       {/* BUTTON */}
//       <button
//         type="submit"
//         disabled={loading}
//         className="w-full h-[52px] bg-blue-600 hover:bg-blue-700
//                  text-white font-semibold rounded-xl mt-6
//                  transition-all duration-300 hover:scale-[1.02]
//                  shadow-lg disabled:opacity-60"
//       >
//         {loading ? "Loading..." : "Sign Up"}
//       </button>

//       {/* FOOTER TEXT */}
//       <p className="text-gray-400 mt-8 text-sm text-center">
//         Already have an account?{" "}
//         <span
//           className="text-blue-400 cursor-pointer hover:underline"
//           onClick={() => navigate("/signin")}
//         >
//           Sign In
//         </span>
//       </p>
//     </form>

//     {/* GLOW EFFECT */}
//     <div className="absolute w-[320px] h-[320px] bg-blue-500/10 blur-[140px] rounded-full" />
//   </div>
// );
