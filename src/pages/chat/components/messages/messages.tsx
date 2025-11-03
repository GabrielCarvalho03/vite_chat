import { useEffect, useState, useRef } from "react";
import { rtdb } from "../../../../services/firebase";
import { ref, onValue, push, off } from "firebase/database";
import { useListChat } from "../../../hooks/useListChat/useListChat";

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-3 py-1">
      <span className="animate-pulse">•</span>
      <span className="animate-pulse delay-150">•</span>
      <span className="animate-pulse delay-300">•</span>
    </div>
  );
}

type MessagesProps = {
  messages: any[];
};

export const Messages = ({ messages }: MessagesProps) => {
  const { setMessages } = useListChat();
  const [text, setText] = useState("");
  const [messagesState, setMessagesState] = useState(messages);
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  //   useEffect(() => {
  //     setMessages(chat.messages);
  //   }, [chat]);

  //   useEffect(() => {
  //     endRef.current?.scrollIntoView({ behavior: "smooth" });
  //   }, [messages]);
  //   function send() {
  //     if (!text.trim()) return;

  //     const newMsg = {
  //       fromMe: true,
  //       text: text.trim(),
  //       time: new Date().toLocaleTimeString([], {
  //         hour: "2-digit",
  //         minute: "2-digit",
  //       }),
  //       timestamp: Date.now(),
  //     };

  //     // Salva a mensagem no Firebase Realtime Database
  //     const chatMessagesRef = ref(rtdb, `chats/${chat.id}/messages`);
  //     push(chatMessagesRef, newMsg);

  //     setText("");

  //     // Simula resposta
  //     setIsTyping(true);
  //     setTimeout(() => {
  //       const responseMsg = {
  //         fromMe: false,
  //         text: "Legal! Recebi sua mensagem.",
  //         time: new Date().toLocaleTimeString([], {
  //           hour: "2-digit",
  //           minute: "2-digit",
  //         }),
  //         timestamp: Date.now(),
  //       };

  //       // Salva a resposta no Firebase
  //       push(chatMessagesRef, responseMsg);
  //       setIsTyping(false);
  //     }, 2000);
  //   }

  useEffect(() => {
    setMessagesState(messages);
  }, [messages]);

  const send = async () => {
    if (!text.trim()) return;
    const chatref = ref(rtdb, `chats/chat_4560_21/messages`);
    const newMessageRef = push(chatref);
    const newMsg = {
      id: newMessageRef.key,
      senderId: "21",
      type: "seller",
      message: text.trim(),
      timestamp: Date.now(),
    };

    await push(chatref, newMsg);
    setMessages([...messagesState, newMsg]);
    setMessagesState((prevMessages) => [...prevMessages, newMsg]);
    setText("");
  };

  return (
    <div className="flex-1 flex flex-col overflow-y-auto">
      {/* Top bar */}
      {/* <div className="flex items-center gap-3 p-4 border-b border-gray-100">
        <img
          src={chat.avatar}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="text-sm font-semibold">{chat.name}</div>
          <div className="text-xs text-gray-500">{chat.status}</div>
        </div>
        <div className="text-gray-400 text-sm">🔍</div>
      </div> */}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[url('data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'64\' height=\'64\' viewBox=\'0 0 64 64\'><circle cx=\'8\' cy=\'8\' r=\'2\' fill=\'%23f3f4f6\'/></svg>')]">
        {messagesState?.map((m) => (
          <div
            key={m.id}
            className={`max-w-[70%] break-words p-3 rounded-lg ${
              m.type !== "user"
                ? "ml-auto bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-800"
            }`}
          >
            <div className="text-sm">{m.message}</div>
            <div className="text-[11px] mt-1 text-gray-300 text-right">
              {m.time}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="max-w-[40%] p-2 rounded-full bg-gray-100 text-gray-800">
            <TypingDots />
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Input area */}
      <div className="p-3 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-full hover:bg-gray-100">📎</button>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              //   if (e.key === "Enter") send();
            }}
            placeholder="Mensagem"
            className="flex-1 rounded-full border border-gray-200 px-4 py-2 focus:outline-none"
          />
          <button
            onClick={send}
            className="ml-2 rounded-full bg-indigo-600 px-4 py-2 text-white font-medium"
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
};
