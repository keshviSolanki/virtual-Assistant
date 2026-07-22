import React, { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { UserDataContext } from "./context/UserContext";

import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Customize from "./pages/Customize";
import Customize2 from "./pages/Customize2";
import Home from "./pages/Home";
import FrontPage from "./pages/FrontPage";
import LearnMore from "./pages/LearnMore";

function App() {
  const { userData, loading, authReady } = useContext(UserDataContext);

  if (!authReady) {
    return (
      <div className="h-screen flex justify-center items-center text-white">
        Loading...
      </div>
    );
  }
  return (
    <Routes>
      {/*learn more*/}
      <Route path="/learn-more" element={<LearnMore />} />

      {/* Landing Page */}
      <Route path="/landing" element={<FrontPage />} />

      {/* Authentication */}
      <Route
        path="/signin"
        element={!userData ? <SignIn /> : <Navigate to="/customize" replace />}
      />

      <Route
        path="/signup"
        element={!userData ? <SignUp /> : <Navigate to="/customize" replace />}
      />

      {/* Assistant Setup */}
      <Route
        path="/customize"
        element={userData ? <Customize /> : <Navigate to="/signin" replace />}
      />

      <Route
        path="/customize2"
        element={userData ? <Customize2 /> : <Navigate to="/signin" replace />}
      />

      {/* Assistant Chat */}
      <Route
        path="/home"
        element={userData ? <Home /> : <Navigate to="/signin" replace />}
      />
      <Route
        path="/"
        element={
          userData ? <Navigate to="/home" /> : <Navigate to="/signin" replace />
        }
      />
    </Routes>
  );
}

export default App;
