import { useEffect, useState } from "react";
import { rtdb } from "../../../../services/firebase";
import { onValue, ref, off } from "firebase/database";
import { useListChat } from "../../../hooks/useListChat/useListChat";

function Header() {
  return (
    <div className="flex items-center justify-between p-4 border-b border-gray-100">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
          G
        </div>
        <div>
          <div className="text-sm font-semibold">Gabriel</div>
          <div className="text-xs text-gray-500">Toque para ver perfil</div>
        </div>
      </div>
      <div className="text-sm text-gray-500">⋮</div>
    </div>
  );
}

function SearchBox() {
  return (
    <div className="relative">
      <input
        placeholder="Buscar ou começar uma nova conversa"
        className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-300"
      />
      <button className="absolute right-2 top-2 text-xs text-indigo-600">
        Novo
      </button>
    </div>
  );
}

export const ChatList = () => {
  const { listChat, getMessagesByChatId } = useListChat();

  return (
    <>
      {/* Sidebar: lista de conversas */}
      <aside className="w-80 border-r border-gray-200 flex flex-col">
        <Header />

        <div className="p-3">
          <SearchBox />
        </div>

        <div className="flex-1 overflow-y-auto">
          <ul className="divide-y divide-gray-100">
            {listChat?.map((c) => (
              <li
                key={c.id}
                onClick={() => {
                  getMessagesByChatId(c.chatId);
                }}
                className={`cursor-pointer px-4 py-3 hover:bg-gray-50 flex items-center gap-3 
              
                `}
              >
                <img
                  src={c.avatar}
                  alt={c.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <h4 className="text-sm font-medium truncate">{c.name}</h4>
                    <span className="text-xs text-gray-400">{c.lastTime}</span>
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <p className="text-xs text-gray-600 truncate">
                      {c.lastMessage}
                    </p>
                    {c.unread > 0 && (
                      <span className="ml-2 bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full">
                        {c.unread}
                      </span>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-3 border-t border-gray-100">
          <small className="text-xs text-gray-500">Status: Online</small>
        </div>
      </aside>
    </>
  );
};
