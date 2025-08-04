import { Server, Socket } from "socket.io";
import { socket_enums } from "../../constants/socket.constants";
import { ChatMessage, Game } from "../../types/socket.types";
import { socket_helpers } from "../../helpers/socket.helpers";
import { SendMessage } from "./emit.message.handler";
import { GameModel } from "../../database/socket.models/Game.model";

export const chatHandler = (socket: Socket, io: Server) => {
  socket.on(socket_enums.LISTEN_EVENTS.CHAT_MESSAGE, async ({ message }) => {
    const game: Game = await socket_helpers.getGameBySocketId(socket.id);
    const user = socket_helpers.getUserFromGame(game, socket.id);

    if (!game || !user || typeof message !== "string")
      return SendMessage(io, socket, socket_enums.EMIT_EVENTS.ERROR, {
        message: "bad request",
        code: 400,
      });

    const chatMessage: ChatMessage = { from: user, message: message };
    const updatedGame = await GameModel.findOneAndUpdate(
      {
        roomID: game.roomID,
      },
      {
        $push: {
          chat: chatMessage,
        },
      },
      { new: true }
    );

    return SendMessage(
      io,
      socket,
      socket_enums.EMIT_EVENTS.NEW_CHAT_MESSAGE,
      {
        message: chatMessage,
        game: updatedGame,
      },
      updatedGame?.roomID
    );
  });
};
