import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import StockAnalysis from "./components/stockanalysis";
import Login from "./components/login";
import SignUp from "./components/signup";
import ResetPassword from "./components/ResetPassword";
import InitialScreen from "./components/InitialScreen";

import "./App.css";



function App() {
  return (
    <Router>
      <div>
        {/* Background Video */}
        <video autoPlay loop muted playsInline className="background-video">
          <source src="/animation.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <Routes>
          <Route path="/" element={<InitialScreen />} />
          <Route path="/analyzer" element={<StockAnalysis />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
