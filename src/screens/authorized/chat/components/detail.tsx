import React from "react";
import type { Chat, Message } from "./types";
import { Avatar, Button, Input } from "../../../../components";
import { IoPaperPlaneOutline, IoChevronBack, IoClose } from "react-icons/io5";
import clsx from "clsx";

interface DetailProps {
  onBack: () => void;
  onClose: () => void;
  chat: Chat;
}

const messages: Message[] = [
  {
    id: 1,
    from: "citra",
    text: "Pagi, laporan kemarin udah dicek?",
    time: "08:15",
  },
  {
    id: 2,
    from: "me",
    text: "Udah, aku sempet koreksi beberapa bagian di bagian finance.",
    time: "08:17",
  },
  {
    id: 3,
    from: "citra",
    text: "Oke noted. Bagian timeline masih sesuai ya?",
    time: "08:18",
  },
  {
    id: 4,
    from: "me",
    text: "Masih, target deliverable tetap minggu depan.",
    time: "08:19",
  },
  {
    id: 5,
    from: "citra",
    text: "Sip, nanti aku update ke tim siang ini.",
    time: "08:20",
  },
  {
    id: 6,
    from: "me",
    text: "Oke, sekalian tanyain progress design ya.",
    time: "08:22",
  },
  {
    id: 7,
    from: "citra",
    text: "Siap. By the way, ada revisi kecil dari client, aku kirim ke email barusan.",
    time: "08:24",
  },
  {
    id: 8,
    from: "me",
    text: "Oke aku cek dulu. Kalau urgent aku kabarin.",
    time: "08:25",
  },
  {
    id: 9,
    from: "citra",
    text: "Thanks. Kita juga ada jadwal meeting jam 3 sore, jangan lupa.",
    time: "08:27",
  },
  {
    id: 10,
    from: "me",
    text: "Noted, aku udah set reminder di kalender.",
    time: "08:28",
  },
  {
    id: 11,
    from: "citra",
    text: "Mantap. Kalau gitu aku lanjut prepare materi meeting dulu.",
    time: "08:29",
  },
  {
    id: 12,
    from: "me",
    text: "Oke, good luck. Aku ping nanti kalau ada update dari sisi backend.",
    time: "08:30",
  },
  { id: 13, from: "citra", text: "Siap, makasih ya.", time: "08:31" },
];

const DetailChat: React.FC<DetailProps> = ({ onBack, onClose, chat }) => {
  return (
    <div className="relative h-full ">
      {/* Header */}
      <div className="flex place-items-center place-content-between p-4 border-b border-base-200 bg-white w-full">
        <div className="flex place-items-center gap-2">
          <div className="cursor-pointer" onClick={onBack}>
            <IoChevronBack />
          </div>
          <div className="flex place-items-center gap-2">
            <Avatar placeholder mask="circle" size="xs">
              {chat?.name[0]}
            </Avatar>
            <div className="font-semibold">{chat?.name}</div>
          </div>
        </div>
        <div className="cursor-pointer" onClick={onClose}>
          <IoClose />
        </div>
      </div>

      {/* Chat area */}
      <div className="flex flex-col bg-base-200 overflow-auto h-[445px]">
        <div className="flex-1 overflow-auto p-3 space-y-3 h-full">
          {messages.length === 0 ? (
            <div className="text-center text-base-300 mt-10">
              No messages yet
            </div>
          ) : (
            messages.map((msg) => (
              <div key={msg?.id}>
                <div
                  className={clsx(
                    "chat",
                    msg.from === "me" ? "chat-end" : "chat-start"
                  )}
                >
                  {/* <div className="chat-image avatar">
                    <div className="w-10 rounded-full">
                      <img
                        alt="Tailwind CSS chat bubble component"
                        src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp"
                      />
                    </div>
                  </div> */}
                  <div className="chat-header text-xs capitalize">
                    {msg.from === "me" ? "" : msg.from}
                  </div>
                  <div
                    className={clsx(
                      "chat-bubble",
                      msg.from === "me"
                        ? "chat-bubble-neutral"
                        : "chat-bubble-primary"
                    )}
                  >
                    {msg.text}
                  </div>
                  <div className="chat-footer text-xs opacity-50">
                    {msg.from === "me" ? "Seen" : ""}
                    <time>{msg.time}</time>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {/* Input */}
        <div className="border-t border-base-100 bg-white mb-3">
          <Input
            type="textarea"
            placeholder="Message..."
            className="!min-h-[40px] !h-fit !border-0 focus:!shadow-none resize-none"
            suffix={
              <Button
                shape="circle"
                variant="primary"
                size="sm"
                className="text-center text-white "
              >
                <IoPaperPlaneOutline />
              </Button>
            }
          />
        </div>
      </div>
    </div>
  );
};

export default DetailChat;
