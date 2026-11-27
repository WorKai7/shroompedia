import express from "express"
import { shroomsRouter } from "./shrooms/shrooms.router.js"
import { enemiesRouter } from "./enemies/enemies.router.js"

const app = express()
const port = 3000

app.use(express.json())
app.use("/shrooms", shroomsRouter)
app.use("/enemies", enemiesRouter)

app.listen(port, () => {
    console.log("Shroompedia API running on http://localhost:3000")
})