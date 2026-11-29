import { Router } from "express";
import { getAllShrooms, getShroom } from "./shrooms.controller.js";

export const shroomsRouter = Router()

shroomsRouter.get("/", getAllShrooms)
shroomsRouter.get("/:id", getShroom)