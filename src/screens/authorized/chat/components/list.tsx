import clsx from "clsx";
import { Avatar, Button, Indicator } from "../../../../components";
import type { Chat } from "./types";
import { BiSolidCommentEdit } from "react-icons/bi";
import { IoClose } from "react-icons/io5";

const chats: Chat[] = [
  {
    id: 1,
    name: "Citra",
    last: "Besok ada meeting?",
    time: "3h",
    status: "unseen",
  },
  { id: 2, name: "Andi", last: "Mantap bro", time: "2d", status: "unseen" },
  { id: 3, name: "Indra", last: "😂😂😂", time: "1w", status: "seen" },
];

interface ListChatProps {
  onClose: () => void;
  onSelected: (chat: Chat) => void;
  onCreate: () => void;
}

const ListChat = ({ onClose, onSelected, onCreate }: ListChatProps) => {
  return (
    <div className="relative h-full">
      <div className="flex place-items-center place-content-between p-4 border-b border-base-200">
        <div className="font-semibold">Chat</div>
        <div className="cursor-pointer" onClick={onClose}>
          <IoClose />
        </div>
      </div>

      <div className="max-h-[445px] h-full overflow-auto bg-base-200">
        {chats?.map((c) => (
          <div
            key={c?.id}
            onClick={() => onSelected(c)}
            className="px-4 border-b py-2 bg-white text-xs border-base-200 hover:bg-base-200 cursor-pointer w-full flex place-content-between"
          >
            <div className="flex place-items-center gap-3">
              <Avatar placeholder mask="circle" size="xs">
                {c?.name[0]}
              </Avatar>
              <div>
                <div className={clsx(c?.status === "seen" ? "" : "font-bold")}>
                  {c?.name}
                </div>
                <div className="font-thin">{c?.last}</div>
              </div>
            </div>

            {c?.status === "unseen" && (
              <Indicator
                position="middle-end"
                indicator={
                  <div aria-label="status" className="status status-primary" />
                }
              />
            )}
          </div>
        ))}
      </div>

      <div className="absolute bottom-4 right-4">
        <Button
          shape="circle"
          size="lg"
          className="!shadow-2xl"
          variant="primary"
          onClick={onCreate}
        >
          <BiSolidCommentEdit />
        </Button>
      </div>
    </div>
  );
};

export default ListChat;
