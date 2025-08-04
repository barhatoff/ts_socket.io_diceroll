import { useNavigate } from "react-router-dom";
import { Games, TGame } from "../../../types";
import { MuiButton } from "../../../ui/mui";

export default function GamesList({ games }: { games: Games | null }) {
  const navigate = useNavigate();

  const returnListElem = (elem: TGame) => {
    return (
      <div className="w-12 d-flex mt-m">
        <div>
          <p className="fc-succ">{elem.roomID}</p>
        </div>
        <div>
          <p className="mt-s mb-s">users: {elem.users.length}</p>
          {elem.users.map((user) => (
            <p>-{user.nickname}</p>
          ))}
        </div>
        <MuiButton
          title="connect to game"
          event={() => navigate(`/socket?roomID=${elem.roomID}`)}
        />
      </div>
    );
  };
  return (
    <div className="mt-xxl d-flex w-12 justify-between">
      <div>
        <h2>Not started games:</h2>
        {games && games.notStarted_games.length > 0 ? (
          games.notStarted_games.map((elem) => returnListElem(elem))
        ) : (
          <div>
            <p className="fc-al mt-m">List is empty! Try to create</p>
          </div>
        )}
      </div>
      <div>
        <h2>Started games:</h2>
        {games && games.started_games.length > 0 ? (
          games.started_games.map((elem) => returnListElem(elem))
        ) : (
          <div>
            <p className="fc-al mt-m">Nobody playing now</p>
          </div>
        )}
      </div>
    </div>
  );
}
