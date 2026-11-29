import "./App.css"
import Header from "./components/Header"
import Splash from "./assets/splash.png"

const App = () => {
    return (
        <div className="app">
            <Header />
            <div className="center">
                <h1>Bienvenue sur Shroompedia !</h1>
                <img className="splash" src={Splash} alt="Splash" />
                <div className="buttons">
                    <a href="#" className="btn">Découvrez les tours de ShroomTD</a>
                    <a href="#" className="btn">Découvrez les ennemis de ShroomTD</a>
                </div>
            </div>
        </div>
    )
}

export default App