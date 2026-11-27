ALTER TABLE `enemies` ADD `description_sprite` text;--> statement-breakpoint
ALTER TABLE `enemies` DROP COLUMN `description_sprite_front`;--> statement-breakpoint
ALTER TABLE `enemies` DROP COLUMN `description_sprite_back`;