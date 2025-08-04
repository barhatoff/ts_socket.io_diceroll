import { Skeleton } from "@mui/material";
import { IGameState } from "../../../contexts/SocketContext";
import { MuiButton } from "../../../ui/mui";
import { enums } from "../../../constants/constant";

export default function SocketControllPanel({ state }: { state: IGameState }) {
  const { socket } = state;

  return (
    <div>
      <MuiButton
        width="100%"
        title="start game"
        event={() => socket?.emit(enums.EMITTING_EVENTS.START_GAME)}
        disabled={
          !!state.game?.game_stats.startedAt || state.game?.game_stats.finished
        }
      />
      <MuiButton
        width="100%"
        title="throw dice roll"
        event={() => socket?.emit(enums.EMITTING_EVENTS.DICE_ROLL)}
        disabled={!state.game?.game_stats.startedAt}
      />
      {state.game ? (
        <h2 className="mt-l">TURN TO MOVE</h2>
      ) : (
        <Skeleton
          className="w-12 mt-m"
          variant="rectangular"
          style={{ height: "10rem" }}
        />
      )}
      <p className="mb-l fc-succ fs-xl mt-m">
        {state.game?.game_stats.player_move_order}
      </p>
    </div>
  );
}
