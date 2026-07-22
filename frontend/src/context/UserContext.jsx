import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const UserDataContext = createContext();

const UserContext = ({ children }) => {
  const serverUrl = "https://virtual-assistant-l8t6.onrender.com";

  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [frontendImg, setFrontendImg] = useState(null);
  const [backendImg, setBackendImg] = useState(null);
  const [selectedImg, setSelectedImg] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  // ✅ Get current logged-in user
  const handleCurrentUser = async () => {
    try {
      const res = await axios.get(`${serverUrl}/api/user/current`, {
        withCredentials: true, // send cookies
      });

      setUserData(res.data);
    } catch (error) {
      console.log("Current user error:", error.response?.data || error.message);
      setUserData(null);
    } finally {
      setLoading(false);
      setAuthReady(true);
    }
  };

  // ✅ Gemini / Assistant API call
  const getGeminiResponse = async (command) => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/user/asktoassistant`, // ⚠️ match backend route exactly
        {
          command, // cleaner syntax
        },
        {
          withCredentials: true,
        },
      );

      return result.data;
    } catch (error) {
      console.log("Gemini error:", error.response?.data || error.message);

      throw error;
    }
  };

  useEffect(() => {
    handleCurrentUser();
  }, []);

  return (
    <UserDataContext.Provider
      value={{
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
        getGeminiResponse,
        authReady,
      }}
    >
      {children}
    </UserDataContext.Provider>
  );
};

export default UserContext;
