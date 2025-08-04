import { Skeleton } from "@mui/material";
import { IGameState } from "../../../contexts/SocketContext";
import { User } from "../../../types";

export default function SocketPlayers({
  state,
  user,
}: {
  state: IGameState;
  user: User | null;
}) {
  if (!state.game)
    return (
      <Skeleton
        variant="rectangular"
        className="w-12"
        style={{ height: "15rem" }}
      />
    );
  return (
    <div>
      <h2>Players</h2>
      {state.game?.users.map((state_user) => (
        <div
          className="d-flex mb-m"
          style={
            user?._id === state_user.user_id ? { border: "1px solid gold" } : {}
          }
        >
          <img
            src={state_user.avatarUrl}
            style={{ width: "5rem", height: "5rem" }}
          />
          <div className="ml-s">
            <p>{state_user.nickname}</p>
            <p className={state_user.status === "ONLINE" ? "fc-succ" : "fc-al"}>
              {state_user.status}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
