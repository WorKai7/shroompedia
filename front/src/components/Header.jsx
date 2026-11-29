import "./Header.css"
import Logo from "../assets/logo.png"
import { NavLink } from "react-router"

const Header = () => {
  return (
    <div className="header">
        <ul className="primaryMenu">
            <li><NavLink to="/"><img className="logo" src={Logo} alt="Logo" /></NavLink></li>
            <li><NavLink className="menuLink" to="/">Accueil</NavLink></li>
            <li><NavLink className="menuLink" to="/shrooms">Shrooms</NavLink></li>
            <li><NavLink className="menuLink" to="/enemies">Ennemis</NavLink></li>
        </ul>
        <ul className="secondaryMenu">
            <li><NavLink className="menuLink" to="/download">Jouer à ShroomTD</NavLink></li>
            <li><a className="menuLink" href="https://github.com/SparkasseLabank/Shroom-TD" target="blank">Contribuer</a></li>
        </ul>
    </div>
  )
}

export default Header