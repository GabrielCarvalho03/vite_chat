import { create } from "zustand";
import type { UseChatListProps } from "./types";
import { rtdb } from "../../../services/firebase";
import { get, ref } from "firebase/database";

export const useListChat = create<UseChatListProps>((set) => ({
  listChat: [],
  setListChat: (listChat) => set({ listChat }),

  messages: [],
  setMessages: (messages) => set({ messages }),
  getMessagesByChatId: async (chatId) => {
    try {
      const chatRef = ref(rtdb, `chats/${chatId}/messages`);
      const snapshot = await get(chatRef);
      if (snapshot.exists()) {
        set({ messages: Object.values(snapshot.val()) });

        return Object.values(snapshot.val());
      }
    } catch (error) {
      console.error("Erro ao buscar mensagens:", error);
    }
    return [];
  },
}));
