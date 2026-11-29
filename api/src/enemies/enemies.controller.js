import { db } from "../db/client.js"
import { enemiesTable } from "../db/schema.js"
import { eq } from "drizzle-orm"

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


export const getEnemy = async (req, res) => {
    try {
        const enemy = await db.select().from(enemiesTable).where(eq(enemiesTable.id, req.params.id))

        if (enemy.length === 0) return res.status(404).json({ error: "No enemy found with this id" })

        res.json(enemy)
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: error })
    }
}