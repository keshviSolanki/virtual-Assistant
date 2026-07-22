import React, { useContext } from "react";
import { UserDataContext } from "../context/UserContext";

function Card({ image }) {
  const {
    serverUrl,
    userData,
    setUserData,
    loading,
    frontendImg,
    setFrontendImg,
    backendImg,
    setBackendImg,
    selectedImg,
    setSelectedImg,
  } = useContext(UserDataContext);
  return (
    <div
      className={`w-[70px] h-[140px] lg:w-[240px] lg:h-[320px] bg-[#0b0b2a] border border-blue-500 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300 cursor-pointer hover:shadow-2xl hover:shadow-black-950 hover:border-4 hover:border-white
         ${selectedImg == image ? "border-8 border-white shadow-2xl shadow-blue-900" : null} `}
      onClick={() => {
        (setSelectedImg(image), setBackendImg(null), setFrontendImg(null));
      }} // j select krse te set-upload ma jti rese img
    >
      <img src={image} alt="assistant" className="w-full h-full object-cover" />
    </div>
  );
}

export default Card;
