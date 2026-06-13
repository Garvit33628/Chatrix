
import React from "react";
import ScrollableFeed from "react-scrollable-feed";
import {
  isSameSender,
  isLastMessage,
  isSameSenderMargin,
  isSameUser,
} from "../config/ChatLogics";
import { ChatState } from "../Context/ChatProvider";
import { Tooltip } from "./ui/tooltip";
import { Avatar } from "./ui/avatar";

const ScrollableChat = ({ messages }) => {
  const { user } = ChatState();

  return (
    <ScrollableFeed>
      {messages &&
        messages.map((m, i) => (

          <div
  key={m._id}
  style={{
    display: "flex",
    alignItems: "flex-end",
    width: "100%",
    justifyContent:
      m.sender._id === user._id ? "flex-end" : "flex-start",
    marginTop: isSameUser(messages, m, i) ? 3 : 10,
  }}
>
  {m.sender._id !== user._id && (
    <div
      style={{
        width: "40px", // reserve avatar space
        display: "flex",
        justifyContent: "center",
        marginRight: "5px",
      }}
    >
      {(isSameSender(messages, m, i, user._id) ||
        isLastMessage(messages, i, user._id)) && (
        <Tooltip content={m.sender.name} showArrow>
          <Avatar
            name={m.sender.name}
            src={m.sender.pic}
            size="sm"
            cursor="pointer"
          />
        </Tooltip>
      )}
    </div>
  )}

  <span
    style={{
      backgroundColor:
        m.sender._id === user._id ? "#BEE3F8" : "#B9F5D0",
      borderRadius: "20px",
      padding: "5px 15px",
      maxWidth: "75%",
      wordBreak: "break-word",
    }}
  >
    {m.content}
  </span>
</div>
        ))}
    </ScrollableFeed>
  );
};

export default ScrollableChat;