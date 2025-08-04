import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";
import {
  IGameState,
  initialSocketState,
  SocketReducer,
  TSocketContextActions,
} from "./SocketContext";

import { io, Socket } from "socket.io-client";
import { TChatMessage, TError, TGame, TUser } from "../types";
import { enums } from "../constants/constant";

interface SocketContextProps {
  state: IGameState;
  dispatch: React.Dispatch<TSocketContextActions>;
}

const SocketContext = createContext<SocketContextProps | undefined>(undefined);

export const SocketProvider: React.FunctionComponent<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [state, dispatch] = useReducer(SocketReducer, initialSocketState);
  const [socket, setSocket] = useState<Socket>();

  useEffect(() => {
    const newSocket = io("wss://localhost:1234", {
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
      autoConnect: false,
      withCredentials: true,
    });

    setSocket(newSocket);
    dispatch({ type: "set_socket", payload: newSocket });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!socket) return;
    // LISTENER
    socket.on(
      enums.LISTEN_EVENTS.JOINED_TO_ROOM,
      (payload: { user: TUser; game: TGame }) => {
        const { user, game } = payload;
        dispatch({
          type: "update_room",
          payload: game,
          message: {
            message: `${user?.nickname ?? ""} connected`,
            snackbar_trigger: true,
          },
        });
      }
    );
    socket.on(
      enums.LISTEN_EVENTS.RECONECT_TO_ROOM,
      (payload: { user: TUser; game: TGame }) => {
        const { user, game } = payload;
        dispatch({
          type: "update_room",
          payload: game,
          message: {
            message: `${user.nickname} reconnected`,
            snackbar_trigger: true,
          },
        });
      }
    );
    socket.on(
      enums.LISTEN_EVENTS.USER_DISCONNECT,
      (payload: { user: TUser; game: TGame }) => {
        const { user, game } = payload;
        dispatch({
          type: "update_room",
          payload: game,
          message: {
            message: `${user.nickname} disconnected`,
            snackbar_trigger: true,
          },
        });
      }
    );
    socket.on(
      enums.LISTEN_EVENTS.WAIT_TO_PLAYER_MOVE,
      (payload: { user: TUser; game: TGame }) => {
        const { user, game } = payload;
        dispatch({
          type: "waiting_player_move",
          payload: game,
          message: {
            message: `${user.nickname} turn to move`,
            snackbar_trigger: true,
          },
        });
      }
    );
    socket.on(
      enums.LISTEN_EVENTS.DICEROLL_THROW,
      (paylaod: { user: TUser }) => {
        dispatch({
          type: "dice_roll_throw",
          message: {
            message: `${paylaod.user.nickname} throw dice roll`,
            snackbar_trigger: true,
          },
        });
      }
    );
    socket.on(
      enums.LISTEN_EVENTS.DICEROLL_RESULT,
      (payload: { user: TUser; result: number }) => {
        const { user, result } = payload;
        dispatch({
          type: "dice_roll_result",
          message: {
            message: `${user.nickname} throw dice roll. Result: ${result}`,
            snackbar_trigger: true,
          },
        });
      }
    );
    socket.on(
      enums.LISTEN_EVENTS.NEW_CHAT_MESSAGE,
      (payload: { message: TChatMessage; game: TGame }) => {
        const { message, game } = payload;
        dispatch({
          type: "new_chat_message",
          payload: game,
        });
      }
    );
    socket.on(
      enums.LISTEN_EVENTS.GAME_ENDED,
      (payload: { user: TUser; game: TGame }) => {
        const { user, game } = payload;
        dispatch({
          type: "game_ended",
          payload: game,
          message: {
            message: `Game ended by ${user.nickname}.`,
            snackbar_trigger: true,
          },
        });
      }
    );
    socket.on(enums.LISTEN_EVENTS.ERROR, (paylaod: TError) => {
      dispatch({
        type: "error",
        payload: paylaod,
        message: {
          message: paylaod.message,
          isError: true,
          snackbar_trigger: true,
        },
      });
    });
  }, [socket]);

  return (
    <SocketContext.Provider value={{ state, dispatch }}>
      {children}
    </SocketContext.Provider>
  );
};
export const useSocketContext = () => {
  const context = useContext(SocketContext);
  if (!context)
    throw new Error("useSocketContext must be used within a SocketProvider");
  return context;
};
