// src/pages/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const goToProfile = () => {
    
    navigate("/profile", { state: { from: "Home Page" } });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🏠 Home Page</h1>
      <button onClick={goToProfile}>Go to Profile Page</button>
    </div>
  );
}

