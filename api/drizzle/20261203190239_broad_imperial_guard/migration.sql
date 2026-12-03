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
	`speed` real NOT NULL,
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
INSERT INTO `__new_enemies`(`id`, `name`, `sprite`, `description`, `description_sprite`, `isBoss`, `health`, `shield`, `speed`, `damage`, `money_value`, `physicalWeaknessPercentage`, `magicalWeaknessPercentage`, `physicalResistancePercentage`, `magicalResistancePercentage`, `shieldPhysicalResistancePercentage`, `shieldMagicalResistancePercentage`) SELECT `id`, `name`, `sprite`, `description`, `description_sprite`, `isBoss`, `health`, `shield`, `speed`, `damage`, `money_value`, `physicalWeaknessPercentage`, `magicalWeaknessPercentage`, `physicalResistancePercentage`, `magicalResistancePercentage`, `shieldPhysicalResistancePercentage`, `shieldMagicalResistancePercentage` FROM `enemies`;--> statement-breakpoint
DROP TABLE `enemies`;--> statement-breakpoint
ALTER TABLE `__new_enemies` RENAME TO `enemies`;--> statement-breakpoint
PRAGMA foreign_keys=ON;