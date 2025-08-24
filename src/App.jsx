import React from "react";
import { useRef, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Carta from "./carta";
import bgImage from "./assets/bg.jpeg";
import song from "./assets/m1.mp3";
import GaleriaBloques from "./components/Coverflow";

function HomePage({ onPlayToggle, playing, audioRef }) {
  return (
    <>
      <Navbar onPlayToggle={onPlayToggle} playing={playing} />
      
      <div className="main-content">
        <div className="main-image">
          <img src={bgImage} alt="Background" />
        </div>
        
        {/* Galería de Bloques en lugar del carrusel */}
        <GaleriaBloques />
      </div>
      
      <audio ref={audioRef} src={song} />
    </>
  );
}  

function App() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const handlePlayToggle = () => {
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setPlaying(!playing);
  };

  return (
    <div className="container">
      <Routes>
        <Route 
          path="/" 
          element={
            <HomePage 
              onPlayToggle={handlePlayToggle} 
              playing={playing} 
              audioRef={audioRef} 
            />
          } 
        />
        <Route path="/carta" element={<Carta />} />
      </Routes>
    </div>
  );
}

export default App;