import { NextFunction, Response, Request } from "express";
import { GameModel } from "../../database/socket.models/Game.model";

export const gamesController = {
  get: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const games = await GameModel.find({
        "game_stats.finished": { $ne: true },
      });
      const notStarted_games = games.filter(
        (game) => game.game_stats?.startedAt === undefined
      );
      const started_games = games.filter(
        (game) => game.game_stats?.startedAt !== undefined
      );

      res.status(200).json({ started_games, notStarted_games });
    } catch (error) {
      console.error(error);
      next(error);
    }
  },
};
