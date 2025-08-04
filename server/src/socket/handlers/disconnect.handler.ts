import { Socket, Server } from "socket.io";
import { socket_enums } from "../../constants/socket.constants";
import { GameModel } from "../../database/socket.models/Game.model";
import { SendMessage } from "./emit.message.handler";
import { socket_helpers } from "../../helpers/socket.helpers";

export const disconnectHandler = (socket: Socket, io: Server) => {
  socket.on(socket_enums.LISTEN_EVENTS.DISCONNECT, async () => {
    const game = await GameModel.findOne({
      "users.socket_id": socket.id,
    }).lean();
    if (game) {
      const user = socket_helpers.getUserFromGame(game, socket.id);

      const updatedGame = await GameModel.findOneAndUpdate(
        { "users.socket_id": socket.id },
        {
          $set: {
            "users.$.status": "OFFLINE",
          },
          $push: {
            "game_stats.game_history": `${user?.nickname} disconnected from game`,
          },
        },
        { new: true }
      );

      SendMessage(
        io,
        socket,
        socket_enums.EMIT_EVENTS.USER_DISCONNECT,
        {
          user: user,
          game: updatedGame,
        },
        game.roomID
      );
    }
  });
};
