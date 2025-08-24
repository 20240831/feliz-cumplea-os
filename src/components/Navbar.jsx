import { Link, useLocation } from "react-router-dom";
import happyImage from "../assets/bg.png";
import "./Navbar.css";

function Navbar({ onPlayToggle, playing }) {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <nav className="navbar">
      {/* Botón Play a la izquierda - solo visible en home */}
      {isHome && (
        <button onClick={onPlayToggle} className="nav-btn text-btn play-btn">
          {playing ? "pause" : "play"}
        </button>
      )}

      {/* Espaciador cuando no está en home para mantener la alineación */}
      {!isHome && <div className="nav-spacer"></div>}

      {/* Imagen en el centro */}
      <div className="title-container">
        <img src={happyImage} alt="Happy Birthday" className="title-img" />
      </div>

      {/* Botón que cambia entre "carta" e "inicio" */}
      {isHome ? (
        <Link to="/carta" className="nav-btn text-btn carta-btn">
          carta
        </Link>
      ) : (
        <Link to="/" className="nav-btn text-btn inicio-btn">
          inicio
        </Link>
      )}
    </nav>
  );
}

export default Navbar;