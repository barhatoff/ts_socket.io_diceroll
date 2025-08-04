export const socket_constants = {};

export const socket_enums = {
  DATABASE_TABLES: {
    GAME: "Game",
  },
  LISTEN_EVENTS: {
    JOIN_ROOM: "join_room",
    DISCONNECT: "disconnect",
    START_GAME: "start_game",
    DICE_ROLL: "dice_roll",
    CHAT_MESSAGE: "chat_message",
    END_GAME: "end_game",
  },
  EMIT_EVENTS: {
    JOINED_TO_ROOM: "joined_to_room", // payload: user, game
    RECONECT_TO_ROOM: "reconected_to_room", // payload: user, game
    USER_DISCONNECT: "user_disconnected", // payload: user, game

    NEW_CHAT_MESSAGE: "new_chat_message", // payload: message, game

    WAIT_TO_PLAYER_MOVE: "waiting_player_move", // payload: user, game
    DICEROLL_THROW: "dice_roll_throw", // payload: user
    DICEROLL_RESULT: "dice_roll_result", // payload: user, result
    GAME_ENDED: "game_ended", // payload: user, game

    ERROR: "error", // {code:, message:}
  },
};
