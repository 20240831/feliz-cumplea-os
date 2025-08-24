import React from 'react';
import Navbar from "./components/Navbar";
import felicidadesImage from "./assets/foto.png";
import "./carta.css"

const Carta = () => {
  
  return (
    <div className="carta-page">
      <Navbar />
      
      <div className="carta-content">
        <div className="carta-container">
          {/* Imagen */}
          <div className="carta-imagen">
            <img 
              src={felicidadesImage} 
              alt="Muchas Felicidades" 
              className="felicidades-image"
            />
          </div>

          {/* Texto */}
          <div className="carta-texto">
            <h2>¡Muchas Felicidades!</h2>
            <p>
              Mi amor, muchas felicidades hoy en tu día. A pesar de que eres una roca, colágeno, y del corto tiempo que te estoy conociendo, quiero felicitarte y decirte que, al verte, en verdad me vienen miles de sentimientos. Al besarte me siento en paz; siento que contigo el mundo se vuelve un poco más sencillo.

Siento que contigo las horas se van rápidas, como la brisa. Aún recuerdo ese día en el que te besé en el coliseo, bajo las estrellas, y solo pensaba: “ella será mía”. Y aún hoy pienso que el universo conspiró para que nos conociéramos.

Solo te digo, mi reina: contigo me atrevo a llegar al fin del mundo, si me lo permites. Y solo quiero decirte que hoy, en tu día, la pases bien y que Dios te permita cumplir todos tus sueños y deseos.

Y recuerda que te quiero un montón. ❤️🎂🎂🎂🎂🎉🎉🎉🎉🎊🎊
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carta;