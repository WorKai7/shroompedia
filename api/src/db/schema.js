import { sqliteTable, int, text, integer } from "drizzle-orm/sqlite-core";
import { SHROOM_TYPE } from "../enums/shroomType.js";

export const shroomsTable = sqliteTable("shrooms", {
    id: int().primaryKey({ autoIncrement: true }),
    name: text().notNull(),
    type: text("type", { enum: SHROOM_TYPE }).notNull(),
    sprite: text().notNull(),
    projectile_sprite: text(),
    description: text().notNull(),
    description_sprite_front: text(),
    description_sprite_back: text(),
})


export const enemiesTable = sqliteTable("enemies", {
    id: int().primaryKey({ autoIncrement: true }),
    name: text().notNull(),
    sprite: text().notNull(),
    description: text().notNull(),
    description_sprite: text(),
    isBoss: integer({ mode: "boolean" })
})