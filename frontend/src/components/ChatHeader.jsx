import { XIcon } from "lucide-react";
import { useChatStore } from "../store/useChatStore";
import { useEffect } from "react";
import { useAuthStore } from "../store/useAuthStore";

function ChatHeader() {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();
  const isOnline = onlineUsers.includes(selectedUser._id);

  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === "Escape") setSelectedUser(null);
    };

    window.addEventListener("keydown", handleEscKey);

    return () => window.removeEventListener("keydown", handleEscKey);
  }, [setSelectedUser]);

  return (
    <div className="sticky top-0 z-20 border-b border-slate-800/60 bg-slate-950/95 backdrop-blur-sm px-5 py-3">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative h-12 w-12 overflow-hidden rounded-2xl border border-slate-800/70 bg-slate-900/80">
            <img
              src={selectedUser.profilePic || "/avatar.png"}
              alt={selectedUser.fullName}
              className="h-full w-full object-cover"
            />
            <span
              className={`absolute bottom-1 right-1 h-2.5 w-2.5 rounded-full border border-slate-950 ${
                isOnline ? "bg-emerald-400" : "bg-slate-600"
              }`}
            />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-100">{selectedUser.fullName}</h2>
            <p className="text-xs text-slate-500">{isOnline ? "Online" : "Offline"}</p>
          </div>
        </div>

        <button
          onClick={() => setSelectedUser(null)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-800/70 bg-slate-900/80 text-slate-400 transition hover:bg-slate-900 hover:text-slate-100"
          type="button"
        >
          <XIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
export default ChatHeader;
