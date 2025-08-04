import mongoose from "mongoose";
import { socket_enums } from "../../constants/socket.constants";

const userSchema = {
  user_id: { type: String, required: true },
  socket_id: { type: String, required: true },
  nickname: { type: String, required: true },
  avatarUrl: { type: String },
  status: {
    type: String,
    enum: ["ONLINE", "OFFLINE", "ABANDONED"],
    default: "ONLINE",
    required: true,
  },
};

const chatMessageSchema = {
  from: userSchema,
  message: { type: String, required: true },
};

const gameSchema = new mongoose.Schema(
  {
    roomID: { type: String, required: true, unique: true },
    game_stats: {
      startedAt: { type: Date },
      moves_counter: { type: Number, default: 0 },
      game_history: { type: [String], default: [] },
      player_move_order: { type: String },
      finished: { type: Boolean, default: false },
    },
    users: {
      type: [userSchema],
      default: [],
    },
    chat: {
      type: [chatMessageSchema],
      default: [],
    },
  },
  { timestamps: true }
);

export const GameModel = mongoose.model(
  socket_enums.DATABASE_TABLES.GAME,
  gameSchema
);
