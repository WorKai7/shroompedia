import { db } from "../db/client.js"
import { enemiesTable } from "../db/schema.js"

export const getAllEnemies = async (req, res) => {
    try {
        const enemies = await db.select().from(enemiesTable)

        if (enemies.length === 0) return res.status(204).json(enemies)
        
        res.json(enemies)
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: error })
    }
}