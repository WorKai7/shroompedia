import axios from "axios"
import { useEffect, useState } from "react"
import Header from "../components/Header"
import "./EnemiesPage.css"
import Card from "../components/Card"

const EnemiesPage = () => {
    const [enemies, setEnemies] = useState([])

    useEffect(() => {
        const getAllEnemies = async () => {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/enemies`)
            setEnemies(res.data)
        }

        getAllEnemies()
    }, [])

    return (
        <div className="enemies">
            <Header />
            <h1>Page Ennemis</h1>
            <div className="grid">
                {enemies.map(e => (
                    <Card entity={e} />
                ))}
            </div>
        </div>
    )
}

export default EnemiesPage