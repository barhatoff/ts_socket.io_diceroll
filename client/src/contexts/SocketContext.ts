import { Socket } from "socket.io-client";
import { TError, TGame, TMessage } from "../types";

export interface IGameState {
  socket: Socket | null;
  game: TGame | null;
  error?: TError;
  message?: TMessage;
}

export type TSocketContextActions =
  | { type: "set_socket"; payload: Socket }
  | { type: "update_room"; payload: TGame; message: TMessage }
  | { type: "error"; payload: TError; message: TMessage }
  | { type: "waiting_player_move"; payload: TGame; message: TMessage }
  | { type: "dice_roll_throw"; message: TMessage }
  | { type: "dice_roll_result"; message: TMessage }
  | { type: "new_chat_message"; payload: TGame }
  | { type: "game_ended"; payload: TGame; message: TMessage }
  | { type: "close_snackbar" };

export const initialSocketState: IGameState = {
  socket: null,
  game: null,
};

export const SocketReducer = (
  state: IGameState,
  action: TSocketContextActions
) => {
  switch (action.type) {
    case "set_socket":
      return {
        ...state,
        socket: action.payload as Socket,
      };
    case "update_room":
      return {
        ...state,
        game: action.payload as TGame,
        message: action.message as TMessage,
      };
    case "waiting_player_move":
      return {
        ...state,
        game: action.payload as TGame,
        message: action.message as TMessage,
      };
    case "dice_roll_throw":
      return { ...state, message: action.message as TMessage };
    case "dice_roll_result":
      return { ...state, message: action.message as TMessage };
    case "new_chat_message":
      return { ...state, game: action.payload as TGame };
    case "game_ended":
      return {
        ...state,
        game: action.payload as TGame,
        message: action.message as TMessage,
      };
    case "error":
      return {
        ...state,
        error: action.payload as TError,
        message: action.message as TMessage,
      };
    case "close_snackbar":
      return {
        ...state,
        message: { ...state.message, snackbar_trigger: false, message: "" },
      };
    default:
      return state;
  }
};
