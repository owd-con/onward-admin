import React, { useState } from "react";
import { IoChevronBack, IoClose } from "react-icons/io5";
import { Avatar, Button, Input, Radio } from "../../../../components";
import type { Chat } from "./types";

type CreateChatProps = {
  onBack: () => void;
  onClose: () => void;
  onCreate: (chat: Chat) => void;
};

const user: Chat[] = [
  {
    id: 1,
    name: "Citra",
  },
  {
    id: 2,
    name: "Andi",
  },
  {
    id: 3,
    name: "Indra",
  },
];

const CreateChat: React.FC<CreateChatProps> = ({
  onBack,
  onClose,
  onCreate,
}) => {
  const [select, setSelect] = useState<Chat>();

  return (
    <div className="relative h-full">
      <div className="flex place-items-center place-content-between p-4 border-b border-base-200 bg-white w-full">
        <div className="flex place-items-center gap-2">
          <div className="cursor-pointer" onClick={onBack}>
            <IoChevronBack />
          </div>
          <div className="font-semibold">New chat</div>
        </div>
        <div className="cursor-pointer" onClick={onClose}>
          <IoClose />
        </div>
      </div>

      <div className="flex h-[445px] bg-base-200 flex-col">
        <div className="border-b border-base-200 bg-white ">
          <Input
            placeholder="Search..."
            className="!border-0 focus:!shadow-none"
            prefix={<div>To: </div>}
          />
        </div>
        <div className="flex-1 overflow-auto  space-y-3 flex flex-col">
          {user.map((u) => (
            <Radio
              type="checkbox"
              size="sm"
              name={u?.name}
              checked={select?.id == u?.id}
              onChange={() => setSelect(u)}
              label={
                <div className="flex place-items-center gap-3">
                  <Avatar placeholder mask="circle" size="xs">
                    {u?.name[0]}
                  </Avatar>
                  <div>{u?.name}</div>
                </div>
              }
              labelClassName="place-content-between cursor-pointer border-b border-base-200 py-2 mb-0 bg-white px-3 text-sm"
              variant="primary"
              className=""
            />
          ))}
        </div>
        <div className="p-4">
          <Button
            shape="block"
            variant="primary"
            disabled={!select}
            onClick={() => select && onCreate(select)}
          >
            Chat
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CreateChat;
