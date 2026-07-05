import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="game-header">
        <h1>🎮 Memory Card Game</h1>
      </div>

      <div className="diff">
        <h2>Select Difficulty</h2>
  
        <button className="diff-btn" onClick={() => navigate("/game/easy")}>Easy</button>
        <button className="diff-btn" onClick={() => navigate("/game/medium")}>Medium</button>
        <button className="diff-btn" onClick={() => navigate("/game/hard")}>Hard</button>
      </div>
      </div>
  );
}

export default Home;