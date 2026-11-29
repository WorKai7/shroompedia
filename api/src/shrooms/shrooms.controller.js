import { eq } from "drizzle-orm"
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


export const getShroom = async (req, res) => {
    try {
        const shroom = await db.select().from(shroomsTable).where(eq(shroomsTable.id, req.params.id))

        if (shroom.length === 0) return res.status(404).json({ error: "No shroom found with this id" })

        res.json(shroom)
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: error })
    }
}