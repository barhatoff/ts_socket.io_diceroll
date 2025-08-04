export const socket_helpers = {
  getDurationOfGame: (game_started_At: Date) => {
    if (game_started_At instanceof Date) {
      const now = new Date();
      const diff = Math.floor(
        (now.getTime() - game_started_At.getTime()) / 1000
      );

      const hours = String(Math.floor(diff / 3600)).padStart(2, "0");
      const minutes = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");

      return `${hours}h:${minutes}m`;
    }
    return "00h:00m";
  },
};
