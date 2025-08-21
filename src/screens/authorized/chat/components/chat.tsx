import { useState } from "react";
import { Button } from "../../../../components";
import { FaRocketchat } from "react-icons/fa";
import type { Chat } from "./types";
import ListChat from "./list";
import DetailChat from "./detail";
import CreateChat from "./create";

const ChatSection = () => {
  const [open, setOpen] = useState(false);
  const [activeChat, setActiveChat] = useState<Chat | null>(null);
  const [create, setCreate] = useState(false);

  return (
    <div>
      {open ? (
        <div className="fixed bottom-4 left-4 w-90 h-[500px] bg-base-100 rounded-xl shadow-2xl flex flex-col overflow-hidden">
          {activeChat ? (
            <DetailChat
              chat={activeChat}
              onBack={() => setActiveChat(null)}
              onClose={() => {
                setOpen(!open);
                setActiveChat(null);
              }}
            />
          ) : create ? (
            <CreateChat
              onBack={() => setCreate(false)}
              onClose={() => {
                setOpen(!open);
                setCreate(false);
              }}
              onCreate={(v) => setActiveChat(v)}
            />
          ) : (
            <ListChat
              onClose={() => {
                setOpen(!open);
                setActiveChat(null);
              }}
              onSelected={setActiveChat}
              onCreate={() => setCreate(true)}
            />
          )}
        </div>
      ) : (
        <Button
          className="place-content-between"
          shape="block"
          onClick={() => setOpen(!open)}
        >
          Chat <FaRocketchat />
        </Button>
      )}
    </div>
  );
};

export default ChatSection;
