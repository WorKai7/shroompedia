import 'dotenv/config';
import { drizzle } from 'drizzle-orm/libsql';
import { enemiesTable, shroomsTable } from './schema.js';
import { sql } from "drizzle-orm";
import { shrooms, enemies } from './data.js';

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

    await db.insert(shroomsTable).values(shrooms);
    console.log("Insertion des shrooms")

    await db.insert(enemiesTable).values(enemies)
    console.log("Insertion des ennemis")

    console.log("----- La base de données à bien été seed -----")
}

main()
