import "./App.css"
import { Routes, Route } from "react-router"
import HomePage from "./pages/HomePage"
import ShroomPage from "./pages/ShroomPage"
import EnemiesPage from "./pages/EnemiesPage"

const App = () => {
    return (
        <Routes>
            <Route index element={<HomePage />} />
            <Route path="/shrooms" element={<ShroomPage />} />
            <Route path="/enemies" element={<EnemiesPage />} />
        </Routes>
    )
}

export default App