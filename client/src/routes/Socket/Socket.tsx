import { useEffect, useState } from "react";
import { useSocketContext } from "../../contexts/SocketContextComponent";
import { User } from "../../types";
import { MuiSnackbar } from "../../ui/mui";
import { constant } from "../../constants/constant";
import { useSearchParams } from "react-router-dom";
import { socket_helpers } from "../../helpers/axios/socket.helper";
import {
  SocketChat,
  SocketControllPanel,
  GameHistory,
  SocketPlayers,
  SocketStats,
} from "./childs";

export default function Socket({ user }: { user: User | null }) {
  const [searchParams] = useSearchParams();
  const roomID = searchParams.get("roomID");
  const accessToken = localStorage.getItem("access_token");

  const { state, dispatch } = useSocketContext();
  const { socket } = state;

  const game_started_At = new Date(state.game?.game_stats.startedAt ?? 0);
  const [elapsed, setElapsed] = useState("00h:00m");

  useEffect(() => {
    if (!socket || !roomID || !accessToken) return;

    socket?.connect();
    socket?.emit("join_room", { accessToken, roomID });

    return () => {
      socket.disconnect();
    };
  }, [socket, accessToken]);

  useEffect(() => {
    if (state.game) {
      setElapsed(socket_helpers.getDurationOfGame(game_started_At));
      const interval = setInterval(() => {
        setElapsed(socket_helpers.getDurationOfGame(game_started_At));
      }, 60000);
      return () => clearInterval(interval);
    }
  }, [game_started_At]);

  return (
    <div className="w-12 m-m d-flex justify-around">
      <div className="w-4">
        <SocketControllPanel state={state} />
        <SocketChat state={state} />
      </div>
      <GameHistory state={state} />
      <div className="w-4">
        <SocketPlayers state={state} user={user} />
        <SocketStats
          state={state}
          startedAt={game_started_At}
          elapsed={elapsed}
        />
      </div>
      <MuiSnackbar
        state={state.message ?? constant.SNACKBAR_PRESET}
        setState={() => dispatch({ type: "close_snackbar" })}
      />
    </div>
  );
}
