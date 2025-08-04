import { Socket, Server } from "socket.io";
import { socket_enums } from "../../constants/socket.constants";
import { socket_helpers } from "../../helpers/socket.helpers";
import { Game } from "../../types/socket.types";
import { SendMessage } from "./emit.message.handler";
import { GameModel } from "../../database/socket.models/Game.model";

export const diceRollHandler = (socket: Socket, io: Server) => {
  socket.on(socket_enums.LISTEN_EVENTS.DICE_ROLL, async () => {
    const game: Game = await socket_helpers.getGameBySocketId(socket.id);
    const user = socket_helpers.getUserFromGame(game, socket.id);

    if (!game)
      return SendMessage(io, socket, socket_enums.EMIT_EVENTS.ERROR, {
        message: "bad request",
        code: 400,
      });

    if (game.game_stats?.player_move_order !== user?.nickname)
      return SendMessage(io, socket, socket_enums.EMIT_EVENTS.ERROR, {
        message: "not your turn!",
        code: 400,
      });

    if (game.game_stats?.finished)
      return SendMessage(io, socket, socket_enums.EMIT_EVENTS.ERROR, {
        message: "game ended. start new!",
        code: 400,
      });

    SendMessage(
      io,
      socket,
      socket_enums.EMIT_EVENTS.DICEROLL_THROW,
      { user },
      game.roomID
    );
    const diceroolresult = Math.floor(Math.random() * 6) + 1;
    setTimeout(
      () =>
        SendMessage(
          io,
          socket,
          socket_enums.EMIT_EVENTS.DICEROLL_RESULT,
          {
            user,
            result: diceroolresult,
          },
          game.roomID
        ),
      2000
    );

    const nextUser = socket_helpers.returnNextUser(user, game);
    const updatedGame = await GameModel.findOneAndUpdate(
      { roomID: game.roomID },
      {
        $set: { "game_stats.player_move_order": nextUser?.nickname },
        $push: {
          "game_stats.game_history": {
            $each: [
              `${user?.nickname} throw dice roll. Result: ${diceroolresult}`,
              `${nextUser?.nickname} your move is next`,
            ],
          },
        },
        $inc: {
          "game_stats.moves_counter": 1,
        },
      },
      { new: true }
    );

    setTimeout(
      () =>
        SendMessage(
          io,
          socket,
          socket_enums.EMIT_EVENTS.WAIT_TO_PLAYER_MOVE,
          { user: nextUser, game: updatedGame },
          updatedGame?.roomID
        ),
      4000
    );
    return;
  });
};
