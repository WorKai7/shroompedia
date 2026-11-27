import 'dotenv/config';
import { drizzle } from 'drizzle-orm/libsql';
import { enemiesTable, shroomsTable } from './schema.js';
import { sql } from "drizzle-orm";

const db = drizzle(process.env.DB_FILE_NAME);

async function main() {
    await db.delete(shroomsTable)
    await db.delete(enemiesTable)

    await db.run(sql`
        DELETE FROM sqlite_sequence
        WHERE name = 'shrooms'
    `);

    await db.run(sql`
        DELETE FROM sqlite_sequence
        WHERE name = 'enemies'
    `);

    const cshroom = {
        name: "Classic Shroom",
        type: "Physique",
        sprite: "images/towers/classic_shroom1.png",
        projectile_sprite: "images/towers/projectiles/cshroom_projectile.png",
        description: "Le Classic Shroom est le champignon de base de ShroomTD, simpliste, mais efficace ! À l'aide des ses projectiles rouges à points blancs ainsi que de sa bouche ultra extensible, il déraille les ennemis un à un sans aucun scrupule.",
        description_sprite_front: "images/towers/descriptifs/classic_shroom.png",
        description_sprite_back: "images/towers/descriptifs/classic_shroom_back.png"
    }

    const bslime = {
        name: "Blue Slime",
        sprite: "images/enemies/blue_slime.png",
        description: "Le Blue Slime est le slime de base de ShroomTD, avec son allure bleue et visqueuse, il fait peur à tout les débutants... Il est en revanche bien plus faible qu'il n'en à l'air.",
        description_sprite: "images/enemies/descriptifs/blue_slime.png",
        isBoss: false
    }

    await db.insert(shroomsTable).values(cshroom);
    console.log("Insertion du Classic Shroom")

    await db.insert(enemiesTable).values(bslime)
    console.log("Insertion du Blue Slime")

    const shrooms = await db.select().from(shroomsTable);
    console.log("Tous les shrooms : ", shrooms)

    const slimes = await db.select().from(enemiesTable)
    console.log("Tous les slimes : ", slimes)
}

main()
