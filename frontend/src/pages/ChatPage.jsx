import { useChatStore } from "../store/useChatStore";

import BorderAnimatedContainer from "../components/BorderAnimatedContainer";
import ProfileHeader from "../components/ProfileHeader";
import ActiveTabSwitch from "../components/ActiveTabSwitch";
import ChatsList from "../components/ChatsList";
import ContactList from "../components/ContactList";
import ChatContainer from "../components/ChatContainer";
import NoConversationPlaceholder from "../components/NoConversationPlaceholder";

function ChatPage() {
  const { activeTab, selectedUser } = useChatStore();

  return (
    <div className="relative w-full max-w-7xl h-[calc(100vh-3rem)] overflow-hidden">
      <div className="absolute inset-0 rounded-[32px] bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.08),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(148,163,184,0.08),transparent_30%)] pointer-events-none" />
      <BorderAnimatedContainer>
        <div className="grid lg:grid-cols-[320px_minmax(0,1fr)] h-full overflow-hidden">
          <div className="bg-slate-950/85 backdrop-blur-xl border-r border-slate-800/50 flex flex-col h-full">
            <div className="px-6 py-4 border-b border-slate-700/40">
              <h2 className="text-lg font-semibold text-slate-100">SyncUp</h2>
              <p className="text-xs text-slate-500 mt-1">Stay connected in real-time</p>
            </div>

            <ProfileHeader />
            <ActiveTabSwitch />

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {activeTab === "chats" ? <ChatsList /> : <ContactList />}
            </div>
          </div>

          <div className="flex-1 flex flex-col bg-slate-950/60 backdrop-blur-xl overflow-hidden">
            {selectedUser ? <ChatContainer /> : <NoConversationPlaceholder />}
          </div>
        </div>
      </BorderAnimatedContainer>
    </div>
  );
}
export default ChatPage;
