PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_shrooms` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL,
	`type` text NOT NULL,
	`sprite` text NOT NULL,
	`projectile_sprite` text,
	`description` text NOT NULL,
	`description_sprite_front` text,
	`description_sprite_back` text,
	`easy_cost` integer NOT NULL,
	`medium_cost` integer NOT NULL,
	`hard_cost` integer NOT NULL,
	`attack_value` real NOT NULL,
	`range` real NOT NULL,
	`shoot_interval` integer NOT NULL,
	`stun_time` integer,
	`resistance_modifier` real,
	`aoe` integer,
	`max_hit` integer,
	`projectile_speed` integer,
	`speed_modifier` real
);
--> statement-breakpoint
INSERT INTO `__new_shrooms`(`id`, `name`, `type`, `sprite`, `projectile_sprite`, `description`, `description_sprite_front`, `description_sprite_back`, `easy_cost`, `medium_cost`, `hard_cost`, `attack_value`, `range`, `shoot_interval`, `stun_time`, `resistance_modifier`, `aoe`, `max_hit`, `projectile_speed`, `speed_modifier`) SELECT `id`, `name`, `type`, `sprite`, `projectile_sprite`, `description`, `description_sprite_front`, `description_sprite_back`, `easy_cost`, `medium_cost`, `hard_cost`, `attack_value`, `range`, `shoot_interval`, `stun_time`, `resistance_modifier`, `aoe`, `max_hit`, `projectile_speed`, `speed_modifier` FROM `shrooms`;--> statement-breakpoint
DROP TABLE `shrooms`;--> statement-breakpoint
ALTER TABLE `__new_shrooms` RENAME TO `shrooms`;--> statement-breakpoint
PRAGMA foreign_keys=ON;