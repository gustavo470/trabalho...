import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [playing, setPlaying] = useState(true);

  return (
    <div className="app">
      <div className="card">
    
        <div className="imageBox">
          <img src="./public/eu.avif" alt="cover" />
        </div>
        
        <div className="text">
          <h3>Jorge e Mateus</h3>
          <p>Os Anjos Cantam</p>
        </div>


        <div className="waveWrap">
          <div className="wave1"></div>
          <div className="wave2"></div>
        </div>

        <div className="timeline">
          <span>03:26</span>
          <input type="range" />
          <span>07:19</span>
        </div>

        <div className="controls">
          <button></button>
          <button>⏮</button>

          <button
            className="mainBtn"
            onClick={() => setPlaying(!playing)}
          >
            {playing ? "⏸" : "▶"}
          </button>

          <button>⏭</button>
          <button></button>
        </div>

      </div>  
    </div>
  );
}