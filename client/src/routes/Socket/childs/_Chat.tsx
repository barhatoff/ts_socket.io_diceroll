import { useState } from "react";
import { MuiButton, MuiTextfield } from "../../../ui/mui";
import { IGameState } from "../../../contexts/SocketContext";
import { Skeleton } from "@mui/material";
import { enums } from "../../../constants/constant";

type Props = {
  state: IGameState;
};

export default function SocketChat({ state }: Props) {
  const { socket } = state;

  const [chatMessage, setChatMessage] = useState<string | null>(null);
  if (!state.game)
    return (
      <Skeleton
        variant="rectangular"
        className="w-12"
        style={{ height: "25.4rem" }}
      />
    );
  return (
    <div className="w-12 mt-l b-solid-white h-6 p-relative">
      <div className="m-xxs">
        {state.game?.chat?.map((msg) => (
          <p>
            {msg.from.nickname}: {msg.message}
          </p>
        ))}
      </div>
      <div className="w-12 p-absolute d-flex h-fit" style={{ bottom: 0 }}>
        <MuiTextfield
          label="type message"
          state={chatMessage}
          setState={setChatMessage}
          fontSize={10}
          width="100%"
        />
        <MuiButton
          title="send"
          event={() => {
            if (chatMessage && chatMessage?.length > 0) {
              socket?.emit(enums.EMITTING_EVENTS.CHAT_MESSAGE, {
                message: chatMessage,
              });
            }
          }}
          height="100%"
        />
      </div>
    </div>
  );
}
