ALTER TABLE `shrooms` ADD `easy_cost` integer NOT NULL;--> statement-breakpoint
ALTER TABLE `shrooms` ADD `medium_cost` integer NOT NULL;--> statement-breakpoint
ALTER TABLE `shrooms` ADD `hard_cost` integer NOT NULL;--> statement-breakpoint
ALTER TABLE `shrooms` ADD `attack_value` integer NOT NULL;--> statement-breakpoint
ALTER TABLE `shrooms` ADD `range` real NOT NULL;--> statement-breakpoint
ALTER TABLE `shrooms` ADD `shoot_interval` integer NOT NULL;--> statement-breakpoint
ALTER TABLE `shrooms` ADD `stun_time` integer;--> statement-breakpoint
ALTER TABLE `shrooms` ADD `resistance_modifier` real;--> statement-breakpoint
ALTER TABLE `shrooms` ADD `aoe` integer;--> statement-breakpoint
ALTER TABLE `shrooms` ADD `max_hit` integer;--> statement-breakpoint
ALTER TABLE `shrooms` ADD `projectile_speed` integer;--> statement-breakpoint
ALTER TABLE `shrooms` ADD `speed_modifier` real;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_enemies` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL,
	`sprite` text NOT NULL,
	`description` text NOT NULL,
	`description_sprite` text,
	`isBoss` integer DEFAULT false NOT NULL,
	`health` integer NOT NULL,
	`shield` integer,
	`speed` integer NOT NULL,
	`damage` integer NOT NULL,
	`money_value` integer NOT NULL,
	`physicalWeaknessPercentage` real,
	`magicalWeaknessPercentage` real,
	`physicalResistancePercentage` real,
	`magicalResistancePercentage` real,
	`shieldPhysicalResistancePercentage` real,
	`shieldMagicalResistancePercentage` real
);
--> statement-breakpoint
INSERT INTO `__new_enemies`(`id`, `name`, `sprite`, `description`, `description_sprite`, `isBoss`) SELECT `id`, `name`, `sprite`, `description`, `description_sprite`, `isBoss` FROM `enemies`;--> statement-breakpoint
DROP TABLE `enemies`;--> statement-breakpoint
ALTER TABLE `__new_enemies` RENAME TO `enemies`;--> statement-breakpoint
PRAGMA foreign_keys=ON;