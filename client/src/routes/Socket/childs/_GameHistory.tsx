import { Skeleton } from "@mui/material";
import { IGameState } from "../../../contexts/SocketContext";

type Props = {
  state: IGameState;
};
export default function GameHistory({ state }: Props) {
  if (!state.game)
    return (
      <Skeleton
        className="w-3"
        variant="rectangular"
        style={{ height: "50rem" }}
      />
    );
  return (
    <div className="w-3">
      <h2>Game history</h2>
      {state.game?.game_stats.game_history.map((value) => (
        <p>-{value}</p>
      ))}
    </div>
  );
}
