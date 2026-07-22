import React, { useContext, useState } from "react";
import { UserDataContext } from "../context/UserContext";
import axios from "axios";
import { IoArrowBackOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";

function Customize2() {
  const { userData, backendImg, selectedImg, serverUrl, setUserData } =
    useContext(UserDataContext);
  const [assistantName, setAssistatName] = useState(
    userData?.assistantName || "",
  );

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleUpdateAssistant = async () => {
    try {
      let formData = new FormData();
      formData.append("assistantName", assistantName);
      if (backendImg) {
        formData.append("assistantImg", backendImg);
      } else {
        formData.append("imageUrl", selectedImg);
      }

      const result = await axios.post(
        `${serverUrl}/api/user/update`,
        formData,
        { withCredentials: true },
      );

      console.log(result.data);

      setUserData(result.data);
      // ✅ Go to Home page after successful assistant creation
      navigate("/home");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="min-h-screen bg-black relative overflow-hidden text-white">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#05070d] via-black to-[#05070d]" />

      {/* Glow Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 blur-[140px] rounded-full" />
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 blur-[140px] rounded-full" />

      {/* Back Button */}
      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
        <IoArrowBackOutline
          className="absolute top-6 left-6 text-gray-300 text-3xl cursor-pointer hover:text-white z-20"
          onClick={() => navigate("/customize")}
        />
      </motion.div>

      <div className="relative z-10 min-h-screen flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-2xl"
        >
          {/* Header */}
          <div className="text-center mb-10">
            <span className="bg-white/10 px-4 py-2 rounded-full text-sm">
              Final Setup
            </span>

            <h1 className="text-5xl font-bold mt-6">
              Name Your
              <span className="text-blue-500"> AI Assistant</span>
            </h1>

            <p className="text-gray-400 mt-4">
              Choose a unique name that will represent your personal AI
              companion.
            </p>
          </div>

          {/* Card */}
          <div
            className="bg-white/5 backdrop-blur-xl
                     border border-white/10
                     rounded-3xl p-8 shadow-2xl"
          >
            <label className="text-gray-300 text-sm">Assistant Name</label>

            <input
              type="text"
              placeholder="e.g. Tina, Jarvis, Nova, Athena..."
              value={assistantName}
              onChange={(e) => setAssistatName(e.target.value)}
              className="w-full h-16 mt-3
                       bg-black/40 border border-white/10
                       rounded-2xl px-5 text-lg text-white
                       outline-none focus:border-blue-500
                       transition-all"
            />

            {assistantName && (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                onClick={handleUpdateAssistant}
                className="w-full h-14 mt-8
                         bg-blue-600 hover:bg-blue-700
                         rounded-2xl font-semibold
                         shadow-[0_0_30px_rgba(59,130,246,0.35)]
                         transition-all"
              >
                {!loading ? `Create ${assistantName}` : "Creating Assistant..."}
              </motion.button>
            )}
          </div>

          {/* Progress */}
          <div className="mt-10 text-center">
            <p className="text-gray-500 text-sm">Step 2 of 2 • Almost Ready</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Customize2;
