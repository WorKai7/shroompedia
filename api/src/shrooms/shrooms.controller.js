import { db } from "../db/client.js"
import { shroomsTable } from "../db/schema.js"

export const getAllShrooms = async (req, res) => {
    try {
        const shrooms = await db.select().from(shroomsTable)

        if (shrooms.length === 0) return res.status(204).json(shrooms)
        
        res.json(shrooms)
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: error })
    }
}