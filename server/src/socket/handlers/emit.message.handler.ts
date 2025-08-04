import { Server, Socket } from "socket.io";
import { helpers } from "../../helpers/_helpers";

export const SendMessage = (
  io: Server,
  socket: Socket,
  eventName: string,
  payload: Object,
  roomID?: string
) => {
  if (roomID) {
    helpers.auditSOCKETLog({ event: eventName, roomID: roomID }, true);
    io.to(roomID).emit(eventName, payload);
    return;
  }
  helpers.auditSOCKETLog({ event: eventName }, true);
  socket.emit(eventName, payload);
};
