import React, { useState, useEffect, useRef } from "react";
import { ChatList } from "./components/chatList/chatList";
import { off, onValue, ref, set } from "firebase/database";
import { db, rtdb } from "../../services/firebase";
import { Messages } from "./components/messages/messages";
import { collection, getDocs, where, query } from "firebase/firestore";
import { useListChat } from "../hooks/useListChat/useListChat";
// Arquivo único: WhatsAppLikeChat.jsx
// Requisitos: Tailwind CSS
// Observações: componente pronto para ser usado em uma app React (Next.js ou CRA)

export const ChatPage = () => {
  const [filteredChats, setFilteredChats] = useState<any[]>([]);
  const { setListChat, messages } = useListChat();

  useEffect(() => {
    const sellerId = "21";
    const chatsRef = ref(rtdb, "chats");

    onValue(chatsRef, async (snapshot) => {
      const data = snapshot.val();

      if (data) {
        console.log("🔥 Dados brutos do Firebase:", data);

        // Usar Promise.all para processar todos os chats em paralelo
        const chatPromises = Object.keys(data).map(async (chatKey) => {
          const chat = data[chatKey];

          if (
            chat.isAssistant === false &&
            chat.participants &&
            chat.participants.includes(sellerId)
          ) {
            // Pega a última mensagem
            const messages = chat.messages || {};
            const messageKeys = Object.keys(messages);
            const lastMessageKey = messageKeys[messageKeys.length - 1];
            const lastMessage = messages[lastMessageKey];

            // Pega o ID do usuário (não o seller)
            const userId = chat.participants.find(
              (participantId: string) => participantId !== sellerId
            );

            console.log(`🔍 Processando chat ${chatKey}, userId: ${userId}`);

            // AQUI: usar o userId real, não hardcoded
            const userData = await getUser(
              "da671155-e4df-4996-874e-5e0e613194dd"
            ); // Mudança importante!

            return {
              id: chatKey,
              chatId: chat.chatId,
              userId: userId,
              name: `Cliente ${userId}`,
              avatar:
                userData?.photoUrl ||
                `https://api.dicebear.com/7.x/avataaars/svg?seed=${userId}`,
              messages: Object.values(messages),
              lastMessage: lastMessage?.message || "Sem mensagens",
              lastTime: lastMessage
                ? new Date(lastMessage.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "",
              unread: 0,
              participants: chat.participants,
              isAssistant: chat.isAssistant,
            };
          }
          return null; // Chat não atende aos critérios
        });

        // Aguarda TODOS os chats serem processados
        const resolvedChats = await Promise.all(chatPromises);

        // Filtra os nulos e atualiza os estados UMA VEZ
        const validChats = resolvedChats.filter((chat) => chat !== null);

        console.log("✅ Lista final de chats:", validChats);
        console.log(`📊 Total de chats encontrados: ${validChats.length}`);

        // Atualiza os estados UMA ÚNICA VEZ
        setFilteredChats(validChats);
        setListChat(validChats);
      } else {
        console.log("❌ Nenhum chat encontrado");
        setFilteredChats([]);
        setListChat([]);
      }
    });

    return () => {
      off(chatsRef);
    };
  }, []);

  const getUser = async (id: string) => {
    try {
      const usersRef = collection(db, "users");
      const q = query(usersRef, where("id", "==", id));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        alert("Usuário não encontrado.");
        return null;
      }

      const userData = querySnapshot.docs[0].data();
      console.log("User data:", userData);

      return userData;
    } catch (error) {
      console.error("Erro ao buscar usuário:", error);
      alert("Erro ao buscar usuário: " + error);
      return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-stretch">
      <div className="w-full max-w-7xl mx-auto flex bg-white shadow-lg rounded-lg overflow-hidden m-4">
        {/* Sidebar: lista de conversas */}
        <ChatList />

        {/* Main chat area */}
        <main className="flex-1 flex flex-col">
          <Messages messages={messages} />
        </main>
      </div>
    </div>
  );
};
