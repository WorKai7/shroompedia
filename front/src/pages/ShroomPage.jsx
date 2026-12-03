import axios from "axios"
import { useEffect, useState } from "react"
import Header from "../components/Header"
import "./ShroomPage.css"
import Card from "../components/Card"

const ShroomPage = () => {
    const [shrooms, setShrooms] = useState([])

    useEffect(() => {
        const getAllShrooms = async () => {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/shrooms`)
            setShrooms(res.data)
        }

        getAllShrooms()
    }, [])

    return (
        <div className="shroom">
            <Header />
            <h1 className="title">Page Shrooms</h1>
            <div className="grid">
                {shrooms.map(s => (
                    <Card entity={s} />
                ))}
            </div>
        </div>
    )
}

export default ShroomPage