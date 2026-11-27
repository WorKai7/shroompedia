CREATE TABLE `enemies` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL,
	`sprite` text NOT NULL,
	`description` text NOT NULL,
	`description_sprite_front` text,
	`description_sprite_back` text,
	`isBoss` integer
);
--> statement-breakpoint
CREATE TABLE `shrooms` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL,
	`type` text NOT NULL,
	`sprite` text NOT NULL,
	`projectile_sprite` text,
	`description` text NOT NULL,
	`description_sprite_front` text,
	`description_sprite_back` text
);
