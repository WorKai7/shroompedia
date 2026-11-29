import Header from "../components/Header"
import Button from "../components/Button"
import Splash from "../assets/splash.png"
import "./HomePage.css"
import { NavLink } from "react-router"

const HomePage = () => {
    return (
        <div className="home">
            <Header />
            <div className="center">
                <h1>Bienvenue sur Shroompedia !</h1>
                <img className="splash" src={Splash} alt="Splash" />
                <div className="buttons">
                    <NavLink className="link" to="/shrooms"><Button text="Découvrez les tours de ShroomTD" /></NavLink>
                    <NavLink className="link" to="/enemies"><Button text="Découvrez les ennemis de ShroomTD" /></NavLink>
                </div>
            </div>
        </div>
    )
}

export default HomePage