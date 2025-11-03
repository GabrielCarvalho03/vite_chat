export type chatObject = {
  chatId: string;
  name: string;
  avatar: string;
  lastMessage: string;
  lastTime: string;
  unread: number;
};

export interface UseChatListProps {
  listChat: chatObject[];
  setListChat: (listChat: chatObject[]) => void;

  messages: any[];
  setMessages: (messages: any[]) => void;
  getMessagesByChatId: (chatId: string) => Promise<any[]>;
}
