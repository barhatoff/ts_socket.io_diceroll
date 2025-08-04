// JWT
export type TokenPayload = {
  passed: boolean;
  payload?: {
    user_id: string;
    nickname?: string;
    avatarUrl?: string;
  };
  message?: string;
};

// DB
export type UserInGame = {
  user_id: string;
  socket_id: string;
  nickname: string;
  avatarUrl: string;
  status: "ONLINE" | "OFFLINE" | "ABANDONED";
};
export type ChatMessage = {
  from: UserInGame;
  message: string;
};
export type Game = {
  roomID: string;
  game_stats?: {
    startedAt?: Date;
    moves_counter?: number;
    game_history?: string[] | [];
    player_move_order?: string;
    finished?: boolean;
  };
  users: UserInGame[];
  chat?: ChatMessage[];
};
