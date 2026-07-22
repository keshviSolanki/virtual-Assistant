import React, { useContext, useRef } from "react";
import Card from "../component/Card";
import { useNavigate } from "react-router-dom";
import { IoArrowBackOutline } from "react-icons/io5";
import { motion } from "motion/react";

// images
import img1 from "../assets/img1.avif";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.webp";
import img4 from "../assets/img4.jpeg";
import img5 from "../assets/img5.avif";
import img6 from "../assets/img6.jpg";
import img8 from "../assets/img8.webp";

// context
import { UserDataContext } from "../context/UserContext";

function Customize() {
  const {
    frontendImg,
    setFrontendImg,
    backendImg,
    setBackendImg,
    selectedImg,
    setSelectedImg,
  } = useContext(UserDataContext);

  const navigate = useNavigate(); // ✅ FIXED
  const inputImg = useRef();

  const images = [img1, img2, img3, img4, img5, img6, img8];

  // ✅ handle file upload
  const handleImg = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setBackendImg(file); // real file for backend
    setFrontendImg(URL.createObjectURL(file)); // preview image
    setSelectedImg("upload");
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
          onClick={() => navigate("/")}
        />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <span className="bg-white/10 px-4 py-2 rounded-full text-sm">
            AI Assistant Setup
          </span>

          <h1 className="text-5xl font-bold mt-6">
            Choose Your
            <span className="text-blue-500"> Assistant Avatar</span>
          </h1>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Select a personality image for your assistant or upload your own
            custom avatar to create a unique AI experience.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 place-items-center"
        >
          {images.map((img, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.05,
                y: -8,
              }}
            >
              <Card image={img} />
            </motion.div>
          ))}

          {/* Upload Card */}
          <motion.div
            whileHover={{ scale: 1.05, y: -8 }}
            whileTap={{ scale: 0.97 }}
            className={`w-[170px] h-[240px] lg:w-[240px] lg:h-[320px]
          rounded-3xl overflow-hidden cursor-pointer
          backdrop-blur-xl bg-white/5 border transition-all duration-300
          ${
            selectedImg === "upload"
              ? "border-blue-500 shadow-[0_0_40px_rgba(59,130,246,0.4)]"
              : "border-white/10 hover:border-blue-500/40"
          }`}
            onClick={() => {
              inputImg.current.click();
              setSelectedImg("upload");
            }}
          >
            {!frontendImg ? (
              <div className="w-full h-full flex flex-col items-center justify-center">
                <div className="text-6xl text-blue-400">+</div>

                <h3 className="font-semibold mt-3">Upload Avatar</h3>

                <p className="text-gray-400 text-sm mt-2 text-center px-4">
                  Choose your own assistant image
                </p>
              </div>
            ) : (
              <img
                src={frontendImg}
                alt="upload"
                className="w-full h-full object-cover"
              />
            )}

            <input
              type="file"
              accept="image/*"
              ref={inputImg}
              hidden
              onChange={handleImg}
            />
          </motion.div>
        </motion.div>

        {/* Next Button */}
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center mt-14"
          >
            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.98,
              }}
              onClick={() => navigate("/customize2")}
              className="px-10 py-4
                     bg-blue-600 hover:bg-blue-700
                     rounded-2xl font-semibold
                     shadow-[0_0_30px_rgba(59,130,246,0.4)]"
            >
              Continue Setup →
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default Customize;
