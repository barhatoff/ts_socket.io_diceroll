import { Router } from "express";
import { gamesController } from "../../controllers/src/games.controller";
import { authMiddleware } from "../../middlewares";

const gamesRouter = Router();

gamesRouter.get(
  "/",
  authMiddleware.checkIsUserAuthorizedByToken(),
  gamesController.get
);

export { gamesRouter };
