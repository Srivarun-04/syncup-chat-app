import { useEffect, useRef } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import ChatHeader from "./ChatHeader";
import NoChatHistoryPlaceholder from "./NoChatHistoryPlaceholder";
import MessageInput from "./MessageInput";
import MessagesLoadingSkeleton from "./MessagesLoadingSkeleton";

function ChatContainer() {
  const {
    selectedUser,
    getMessagesByUserId,
    messages,
    isMessagesLoading,
    subscribeToMessages,
    unsubscribeFromMessages,
  } = useChatStore();
  const { authUser } = useAuthStore();
  const messageEndRef = useRef(null);

  useEffect(() => {
    getMessagesByUserId(selectedUser._id);
    subscribeToMessages();

    return () => unsubscribeFromMessages();
  }, [selectedUser, getMessagesByUserId, subscribeToMessages, unsubscribeFromMessages]);

  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <ChatHeader />

      <div className="relative flex-1 bg-slate-950/90">
        <div className="flex-1 overflow-y-auto px-4 py-6 scrollbar-thin">
          {messages.length > 0 && !isMessagesLoading ? (
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg._id}
                  className={`flex ${msg.senderId === authUser._id ? "justify-end" : "justify-start"}`}
                >
                  <article
                    className={`chat-bubble ${
                      msg.senderId === authUser._id ? "chat-bubble-primary" : "chat-bubble-secondary"
                    }`}
                  >
                    {msg.image && (
                      <img
                        src={msg.image}
                        alt="Shared"
                        className="mb-3 block max-h-72 min-w-[180px] max-w-full rounded-3xl object-cover"
                      />
                    )}
                    {msg.text && <p className="text-sm leading-6 text-slate-100">{msg.text}</p>}
                    <div className="mt-2 flex justify-end text-[11px] text-slate-400">
                      {new Date(msg.createdAt).toLocaleTimeString(undefined, {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </article>
                </div>
              ))}
              <div ref={messageEndRef} />
            </div>
          ) : isMessagesLoading ? (
            <MessagesLoadingSkeleton />
          ) : (
            <NoChatHistoryPlaceholder name={selectedUser.fullName} />
          )}
        </div>
      </div>

      <div className="border-t border-slate-800/70 bg-slate-950/90">
        <MessageInput />
      </div>
    </div>
  );
}

export default ChatContainer;
