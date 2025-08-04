import { Skeleton } from "@mui/material";
import { User } from "../../../types";

export default function UserCard({ user }: { user: User | null }) {
  if (!user) return <Skeleton className="w-12" style={{ height: "15rem" }} />;
  return (
    <div>
      <div className="d-flex">
        {user?.profile?.avatarUrl ? (
          <img
            src={user.profile.avatarUrl}
            style={{ width: "10rem", height: "10rem", borderRadius: "100%" }}
          />
        ) : (
          <Skeleton variant="circular" width={"10rem"} height={"10rem"} />
        )}

        {user?.profile?.nickname ? (
          <div className="flex-row w-10 ml-s">
            <p>{user.profile.nickname}</p>
            <p>role: {user.role}</p>
          </div>
        ) : (
          <div className="flex-row w-10 ml-s">
            <Skeleton variant="rectangular" width={"80%"} height={"3rem"} />
            <Skeleton
              variant="rectangular"
              width={"50%"}
              height={"3rem"}
              className="mt-m"
            />
          </div>
        )}
      </div>
      <div className="mt-m">
        <h1>Hello! {user?.email}</h1>
      </div>
    </div>
  );
}
