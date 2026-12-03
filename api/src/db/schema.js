import { sqliteTable, int, text, integer, real } from "drizzle-orm/sqlite-core";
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
    easy_cost: int().notNull(),
    medium_cost: int().notNull(),
    hard_cost: int().notNull(),
    attack_value: real().notNull(),
    range: real().notNull(),
    shoot_interval: int().notNull(),
    stun_time: int(),
    resistance_modifier: real(),
    aoe: int(),
    max_hit: int(),
    projectile_speed: int(),
    speed_modifier: real(),
    min_attack_value: int(),
    max_attack_value: int()
})


export const enemiesTable = sqliteTable("enemies", {
    id: int().primaryKey({ autoIncrement: true }),
    name: text().notNull(),
    sprite: text().notNull(),
    description: text().notNull(),
    description_sprite: text(),
    isBoss: integer({ mode: "boolean" }).notNull().default(false),
    health: int().notNull(),
    shield: int(),
    speed: real().notNull(),
    damage: int().notNull(),
    money_value: int().notNull(),
    physicalWeaknessPercentage: real(),
    magicalWeaknessPercentage: real(),
    physicalResistancePercentage: real(),
    magicalResistancePercentage: real(),
    shieldPhysicalResistancePercentage: real(),
    shieldMagicalResistancePercentage: real(),
})