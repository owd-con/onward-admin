export type Chat = {
  id: number;
  name: string;
  last?: string;
  time?: string;
  status?: "seen" | "unseen";
};

export type Message = {
  id: number;
  from: string;
  text: string;
  time: string;
};

export type User = {
  id: number;
  name: string;
};
