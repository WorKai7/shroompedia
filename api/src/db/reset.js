import 'dotenv/config';
import { drizzle } from 'drizzle-orm/libsql';
import { enemiesTable, shroomsTable } from './schema.js';

const db = drizzle(process.env.DB_FILE_NAME);

async function main() {
    await db.delete(shroomsTable)
    await db.delete(enemiesTable)

    console.log("----- La base de données à bien été reset -----")
}

main()
