import { Skeleton } from "@mui/material";
import { IGameState } from "../../../contexts/SocketContext";
import { MuiButton } from "../../../ui/mui";
import { enums } from "../../../constants/constant";

type Props = {
  state: IGameState;
  startedAt: Date;
  elapsed: string;
};

export default function SocketStats({ state, startedAt, elapsed }: Props) {
  const { socket } = state;
  if (!state.game?.game_stats.startedAt)
    return (
      <Skeleton
        variant="rectangular"
        className="w-12"
        style={{ marginTop: "5rem", height: "20rem" }}
      />
    );
  return (
    <div>
      <h1>Stats:</h1>
      <h2>Moves counter: {state.game?.game_stats.moves_counter}</h2>
      <h2>Started at: {startedAt.toLocaleString()}</h2>
      <h2 className="mb-l">Game duration: {elapsed}</h2>
      <MuiButton
        title="end game"
        event={() => {
          socket?.emit(enums.EMITTING_EVENTS.END_GAME);
        }}
        width="100%"
      />
    </div>
  );
}
