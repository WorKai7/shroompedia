import "./App.css"
import Header from "./components/Header"
import Splash from "./assets/splash.png"
import Button from "./components/Button"

const App = () => {
    return (
        <div className="app">
            <Header />
            <div className="center">
                <h1>Bienvenue sur Shroompedia !</h1>
                <img className="splash" src={Splash} alt="Splash" />
                <div className="buttons">
                    <Button text="Découvrez les tours de ShroomTD" />
                    <Button text="Découvrez les ennemis de ShroomTD" />
                </div>
            </div>
        </div>
    )
}

export default App