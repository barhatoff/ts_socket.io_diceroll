import { Socket } from "socket.io";
import { GameModel } from "../database/socket.models/Game.model";
import { Game, TokenPayload, UserInGame } from "../types/socket.types";

export const socket_helpers = {
  createGame: async (
    roomID: string,
    tokenPayload: TokenPayload,
    socket: Socket
  ) => {
    try {
      if (tokenPayload.payload) {
        const { user_id, nickname, avatarUrl } = tokenPayload.payload;
        const doc: Game = {
          roomID: roomID,
          game_stats: {
            game_history: [`${nickname} connected to game`],
          },
          users: [
            {
              user_id,
              socket_id: socket.id,
              nickname: nickname ?? `user${Math.floor(Math.random() * 100)}`,
              avatarUrl:
                avatarUrl ??
                "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/User-avatar.svg/2048px-User-avatar.svg.png",
              status: "ONLINE",
            },
          ],
        };
        const newRoom = await GameModel.create(doc);
        if (newRoom) return newRoom;
        return false;
      }
    } catch (error) {
      console.log(error);
      return false;
    }
  },
  getUserFromGame: (game: Game, socket_id: string): UserInGame | undefined => {
    if (game) {
      const user = game.users.find((user) => user.socket_id === socket_id);
      return user;
    }
  },
  getGameBySocketId: async (socket_id: string) => {
    const game = await GameModel.findOne({
      "users.socket_id": socket_id,
    }).lean();
    if (game) return game;
  },
  returnNextUser: (user: UserInGame | undefined, game: Game) => {
    if (user) {
      const indexOfCurrentUser = game.users.indexOf(user);
      const indexOfNextUser =
        game.users.length === indexOfCurrentUser + 1
          ? 0
          : indexOfCurrentUser + 1;
      const nextUser = game.users[indexOfNextUser];
      return nextUser;
    }
  },
};
