# Estrutura do Firebase Realtime Database para Chat

## Estrutura Recomendada:

```json
{
  "chats": {
    "chat_1": {
      "id": "chat_1",
      "name": "João Silva",
      "avatar": "https://example.com/avatar.jpg",
      "status": "online",
      "lastMessage": "Oi, tudo bem?",
      "lastMessageTime": "14:30",
      "messages": {
        "msg_1": {
          "fromMe": false,
          "text": "Oi, tudo bem?",
          "time": "14:30",
          "timestamp": 1698765432000
        },
        "msg_2": {
          "fromMe": true,
          "text": "Oi! Tudo sim, e você?",
          "time": "14:32",
          "timestamp": 1698765552000
        }
      }
    },
    "chat_2": {
      "id": "chat_2",
      "name": "Maria Santos",
      "avatar": "https://example.com/avatar2.jpg",
      "status": "offline",
      "lastMessage": "Até logo!",
      "lastMessageTime": "13:45",
      "messages": {
        // mensagens do chat 2
      }
    }
  }
}
```

## Como usar no código:

1. **Para escutar mensagens em tempo real:**
```javascript
const chatRef = ref(rtdb, `chats/${chatId}/messages`);
onValue(chatRef, (snapshot) => {
  const data = snapshot.val();
  // Processar dados...
});
```

2. **Para enviar mensagens:**
```javascript
const chatMessagesRef = ref(rtdb, `chats/${chatId}/messages`);
push(chatMessagesRef, newMessage);
```

3. **Para remover listeners:**
```javascript
off(chatRef);
```