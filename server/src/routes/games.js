import express from "express";
import { INSERT_GAME, GET_GAMES } from "../controllers/games.js";
import validate from "../middlewares/validation.js";
import gameSchema from "../schemas/gameSchema.js";

const router = express.Router();

router.get("/list", GET_GAMES);
router.post("/", validate(gameSchema), INSERT_GAME);

export default router;
