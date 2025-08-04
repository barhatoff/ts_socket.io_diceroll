export type ErrorsType = {
  code: number | string | undefined;
  message: string;
  instructions?: string;
  linkTo?: string;
  details?: any;
};
export type SetError = React.Dispatch<React.SetStateAction<ErrorsType | null>>;

//
export type User = {
  _id: string;
  email: string;
  role: string;
  profile?: { nickname?: string; avatarUrl?: string };
};
export type Games = {
  started_games: TGame[];
  notStarted_games: TGame[];
};

// socket.ts
export type TUser = {
  user_id: string;
  nickname: string;
  avatarUrl: string;
  status: "ONLINE" | "OFFLINE" | "ABANDONED";
};
export type TChatMessage = {
  from: TUser;
  message: string;
};
export type TError = {
  message: string;
  code: number;
};

export type TMessage = {
  message: string;
  snackbar_trigger: boolean;
  isError?: boolean;
  event?: any;
};

export type TGame = {
  roomID: string;
  game_stats: {
    startedAt?: Date;
    moves_counter?: number;
    game_history: string[] | [];
    player_move_order?: string;
    finished?: boolean;
  };
  users: TUser[];
  chat?:
    | {
        from: TUser;
        message: string;
      }[]
    | null;
};
