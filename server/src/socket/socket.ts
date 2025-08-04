import https from "https";
import { Socket, Server } from "socket.io";
import { helpers } from "../helpers/_helpers";
import { connectHandler } from "./handlers/connect.handler";
import { disconnectHandler } from "./handlers/disconnect.handler";
import { startHandler } from "./handlers/start.handler";
import { diceRollHandler } from "./handlers/diceroll.handler";
import { chatHandler } from "./handlers/chat.handler";
import { endgameHandler } from "./handlers/endgame.handler";

export class ServerSocket {
  public static instance: ServerSocket;
  public io: Server;

  constructor(server: https.Server) {
    ServerSocket.instance = this;

    this.io = new Server(server, {
      serveClient: false,
      pingInterval: 10000,
      pingTimeout: 5000,
      cookie: false,
      cors: {
        origin: "https://localhost:3000",
        credentials: true,
      },
    });
    this.io.on("connection", this.StartListeners);
    console.log(helpers.coloredLog("[SOCKET STARTED]"));
  }

  StartListeners = (socket: Socket) => {
    connectHandler(socket, this.io);
    disconnectHandler(socket, this.io);
    startHandler(socket, this.io);
    diceRollHandler(socket, this.io);
    chatHandler(socket, this.io);
    endgameHandler(socket, this.io);
  };
}
