import { Server, Socket } from "socket.io";
import { socket_enums } from "../../constants/socket.constants";
import { GameModel } from "../../database/socket.models/Game.model";
import { socket_helpers } from "../../helpers/socket.helpers";
import { SendMessage } from "./emit.message.handler";

export const startHandler = (socket: Socket, io: Server) => {
  socket.on(socket_enums.LISTEN_EVENTS.START_GAME, async () => {
    const game = await socket_helpers.getGameBySocketId(socket.id);

    if (game && game.game_stats.startedAt) {
      SendMessage(io, socket, socket_enums.EMIT_EVENTS.ERROR, {
        message: "game already started!",
        code: 400,
      });
      return;
    }
    if (game) {
      const user = socket_helpers.getUserFromGame(game, socket.id);
      const player_move_order = game.users[0];
      const updatedGame = await GameModel.findOneAndUpdate(
        { "users.socket_id": socket.id },
        {
          $set: {
            "game_stats.startedAt": Date.now(),
            "game_stats.player_move_order": player_move_order.nickname,
          },
          $push: {
            "game_stats.game_history": `Game started by ${user?.nickname}. ${player_move_order.nickname} move!`,
          },
        },
        { new: true }
      );

      SendMessage(
        io,
        socket,
        socket_enums.EMIT_EVENTS.WAIT_TO_PLAYER_MOVE,
        {
          game: updatedGame,
          user: player_move_order,
        },
        updatedGame?.roomID
      );
    }
  });
};
