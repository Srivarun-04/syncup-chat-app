import { useEffect } from "react";
import { useChatStore } from "../store/useChatStore";
import UsersLoadingSkeleton from "./UsersLoadingSkeleton";
import { useAuthStore } from "../store/useAuthStore";

function ContactList() {
  const { getAllContacts, allContacts, setSelectedUser, isUsersLoading } = useChatStore();
  const { onlineUsers } = useAuthStore();

  useEffect(() => {
    getAllContacts();
  }, [getAllContacts]);

  if (isUsersLoading) return <UsersLoadingSkeleton />;

  return (
    <div className="space-y-2 px-1 pb-4">
      {allContacts.map((contact) => (
        <button
          key={contact._id}
          type="button"
          onClick={() => setSelectedUser(contact)}
          className="w-full rounded-2xl border border-slate-800/70 bg-slate-950/80 p-3 text-left transition hover:border-cyan-400/50 hover:bg-slate-900/90"
        >
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-12 rounded-full overflow-hidden border border-slate-800/70 bg-slate-900/80">
              <img src={contact.profilePic || "/avatar.png"} alt={contact.fullName} className="h-full w-full object-cover" />
              <span className={`absolute bottom-1 right-1 h-2.5 w-2.5 rounded-full border border-slate-950 ${onlineUsers.includes(contact._id) ? "bg-emerald-400" : "bg-slate-600"}`} />
            </div>
            <div className="min-w-0">
              <h4 className="text-sm font-semibold text-slate-100 truncate">{contact.fullName}</h4>
              <p className="text-xs text-slate-500 mt-1">{onlineUsers.includes(contact._id) ? "Online" : "Offline"}</p>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
export default ContactList;
