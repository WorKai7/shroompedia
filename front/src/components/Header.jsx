import "./Header.css"
import Logo from "../assets/logo.png"

const Header = () => {
  return (
    <div className="header">
        <ul className="primaryMenu">
            <li><a href="#"><img className="logo" src={Logo} alt="Logo" /></a></li>
            <li><a className="menuLink" href="#">Accueil</a></li>
            <li><a className="menuLink" href="#">Shrooms</a></li>
            <li><a className="menuLink" href="#">Ennemis</a></li>
        </ul>
        <ul className="secondaryMenu">
            <li><a className="menuLink" href="#">Jouer à ShroomTD</a></li>
            <li><a className="menuLink" href="#">Contribuer</a></li>
        </ul>
    </div>
  )
}

export default Header