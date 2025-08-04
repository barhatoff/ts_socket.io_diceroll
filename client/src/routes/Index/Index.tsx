import { Skeleton } from "@mui/material";
import { Games, SetError, User } from "../../types";
import { MuiButton } from "../../ui/mui";
import axiosHelper from "../../helpers/axios/axios.helper";
import { useNavigate } from "react-router-dom";
import UserCard from "./childs/UserCard";
import { useEffect, useState } from "react";
import GamesList from "./childs/GamesList";

export default function Index({
  setError,
  user,
}: {
  setError: SetError;
  user: User | null;
}) {
  const [games, setGames] = useState<Games | null>(null);
  const navigate = useNavigate();

  const fetch = async () => {
    const res: Games = await axiosHelper("GET", "/games", setError);
    setGames(res);
  };
  useEffect(() => {
    fetch();
  }, []);
  console.log(games);

  if (!user) return <Skeleton className="m-m w-12 h-6" />;
  return (
    <div className="m-m d-flex w-12 justify-between">
      <div className="w-6">
        <UserCard user={user} />
        <GamesList games={games} />
      </div>

      <div className="w-6 align-right d-flex flex-column">
        <MuiButton
          title="Logout"
          event={async () => {
            const res = await axiosHelper("GET", "auth/logout", setError);
            if (res) window.location.href = "/login";
          }}
        />
        <MuiButton
          title="Start game"
          event={() =>
            navigate(
              `/socket?roomID=${user.profile?.nickname}Room_${
                Math.floor(Math.random() * 100) + 1
              }`
            )
          }
          margin="1rem 0 0 0"
        />
      </div>
    </div>
  );
}
