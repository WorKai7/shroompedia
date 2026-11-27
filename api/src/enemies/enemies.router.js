import { Router } from "express";
import { getAllEnemies } from "./enemies.controller.js";

export const enemiesRouter = Router()

enemiesRouter.get("/", getAllEnemies)