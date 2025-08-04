import { Server, Socket } from "socket.io";
import { socket_enums } from "../../constants/socket.constants";
import { authMiddleware } from "../../middlewares";
import { GameModel } from "../../database/socket.models/Game.model";
import { TokenPayload } from "../../types/socket.types";
import { socket_helpers } from "../../helpers/socket.helpers";
import { SendMessage } from "./emit.message.handler";

export const connectHandler = (socket: Socket, io: Server) => {
  socket.on(
    socket_enums.LISTEN_EVENTS.JOIN_ROOM,
    async ({ accessToken, roomID }) => {
      // CHECK ACCESS TOKEN TO CONNECT
      const tokenPayload: TokenPayload =
        await authMiddleware.checkTokenForSocket(accessToken);
      if (!tokenPayload.passed) {
        SendMessage(io, socket, socket_enums.EMIT_EVENTS.ERROR, {
          message: "not authorized",
          code: 401,
        });
        return;
      }

      // IS USER IN GAME ALREADY
      const isUserInGame = await GameModel.findOne({
        "users.socket_id": socket.id,
      });
      if (
        isUserInGame &&
        isUserInGame.roomID !== roomID &&
        !!isUserInGame.game_stats?.finished
      )
        return SendMessage(io, socket, socket_enums.EMIT_EVENTS.ERROR, {
          code: 400,
          message: `already in game with id ${isUserInGame.roomID}`,
        });

      // IS GAME EXIST IF NOT - CREATE
      const game = await GameModel.findOne({ roomID });

      if (game?.game_stats?.finished)
        return SendMessage(io, socket, socket_enums.EMIT_EVENTS.ERROR, {
          code: 400,
          message: "game finished",
        });
      if (!game) {
        const newGame = await socket_helpers.createGame(
          roomID,
          tokenPayload,
          socket
        );
        if (newGame) {
          socket.join(roomID);
          SendMessage(io, socket, socket_enums.EMIT_EVENTS.JOINED_TO_ROOM, {
            game: newGame,
          });
        }
        return;
      }

      const isUserReconect = game.users.find(
        (user) => user.user_id === tokenPayload.payload?.user_id
      );
      if (isUserReconect) {
        socket.join(roomID);
        const updatedGame = await GameModel.findOneAndUpdate(
          { _id: game._id },
          {
            $set: {
              "users.$[elem].status": "ONLINE",
              "users.$[elem].socket_id": socket.id,
            },
            $push: {
              "game_stats.game_history": {
                $each: [`${isUserReconect.nickname} reconnected to game`],
                $slice: -50,
              },
            },
          },
          {
            arrayFilters: [
              {
                "elem.user_id": isUserReconect.user_id,
              },
            ],
            new: true,
          }
        ).lean();
        SendMessage(
          io,
          socket,
          socket_enums.EMIT_EVENTS.RECONECT_TO_ROOM,
          { user: isUserReconect, game: updatedGame },
          roomID
        );
        return;
      }

      // IF IS NEW CONNECT
      socket.join(roomID);
      if (!game.game_stats?.startedAt && tokenPayload.payload) {
        const user = {
          user_id: tokenPayload.payload.user_id,
          socket_id: socket.id,
          nickname:
            tokenPayload.payload.nickname ??
            `user${Math.floor(Math.random() * 100)}`,
          avatarUrl:
            tokenPayload.payload.avatarUrl ??
            "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/User-avatar.svg/2048px-User-avatar.svg.png",
          status: "ONLINE",
        };

        const updatedGame = await GameModel.findOneAndUpdate(
          { _id: game._id },
          {
            $push: {
              "game_stats.game_history": {
                $each: [`${user.nickname} connected to game`],
                $slice: -50,
              },
              users: user,
            },
          },
          { new: true }
        ).lean();
        SendMessage(
          io,
          socket,
          socket_enums.EMIT_EVENTS.JOINED_TO_ROOM,
          { user, game: updatedGame },
          roomID
        );
      }

      // SPECTATOR ->>> do special emit events for spectator
      SendMessage(io, socket, socket_enums.EMIT_EVENTS.JOINED_TO_ROOM, {
        user: {},
        game,
      });
      return;
    }
  );
};
