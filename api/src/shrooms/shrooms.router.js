import { Router } from "express";
import { getAllShrooms } from "./shrooms.controller.js";

export const shroomsRouter = Router()

shroomsRouter.get("/", getAllShrooms)