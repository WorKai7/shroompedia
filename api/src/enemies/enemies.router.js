import { Router } from "express";
import { getAllEnemies, getEnemy } from "./enemies.controller.js";

export const enemiesRouter = Router()

enemiesRouter.get("/", getAllEnemies)
enemiesRouter.get("/:id", getEnemy)