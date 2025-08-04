export const constant = {
  API_DOMEN: "https://localhost:1234/",
  APP_DOMEN: "https://localhost:3000",

  COLORS: {
    ALERT: "#FD4A33",
    SUCCESS: "#479759",
    POPUP: "#d9d9d9",
    FONT_POPUP: "#383838",
    BODY: "#383838",
    HEADER: "#4d4d4d",
    NAV: "#5a5a5a",
  },

  SNACKBAR_PRESET: {
    message: "",
    snackbar_trigger: false,
  },
};

export const enums = {
  EMITTING_EVENTS: {
    JOIN_ROOM: "join_room",
    DISCONNECT: "disconnect",
    START_GAME: "start_game",
    DICE_ROLL: "dice_roll",
    CHAT_MESSAGE: "chat_message",
    END_GAME: "end_game",
  },
  LISTEN_EVENTS: {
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
