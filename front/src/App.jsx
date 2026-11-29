import "./App.css"
import { Routes, Route } from "react-router"
import HomePage from "./pages/HomePage"
import ShroomPage from "./pages/ShroomPage"
import EnemiesPage from "./pages/EnemiesPage"
import NotFoundPage from "./pages/NotFoundPage"

const App = () => {
    return (
        <Routes>
            <Route index element={<HomePage />} />
            <Route path="/shrooms" element={<ShroomPage />} />
            <Route path="/enemies" element={<EnemiesPage />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    )
}

export default App