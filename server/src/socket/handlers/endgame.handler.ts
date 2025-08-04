import { Server, Socket } from "socket.io";
import { socket_enums } from "../../constants/socket.constants";
import { Game } from "../../types/socket.types";
import { socket_helpers } from "../../helpers/socket.helpers";
import { SendMessage } from "./emit.message.handler";
import { GameModel } from "../../database/socket.models/Game.model";

export const endgameHandler = (socket: Socket, io: Server) => {
  socket.on(socket_enums.LISTEN_EVENTS.END_GAME, async () => {
    const game: Game = await socket_helpers.getGameBySocketId(socket.id);
    const user = socket_helpers.getUserFromGame(game, socket.id);

    if (!game || !user)
      return SendMessage(io, socket, socket_enums.EMIT_EVENTS.ERROR, {
        message: "bad request",
        code: 400,
      });

    const updatedGame = await GameModel.findOneAndUpdate(
      { roomID: game.roomID },
      {
        $set: { "game_stats.finished": true },
        $push: {
          "game_stats.game_history": `GAME ENDED by ${user.nickname}`,
        },
      },
      { new: true }
    );
    SendMessage(
      io,
      socket,
      socket_enums.EMIT_EVENTS.GAME_ENDED,
      {
        game: updatedGame,
        user: user,
      },
      updatedGame?.roomID
    );
  });
};
