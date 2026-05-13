import { MessageCircleIcon } from "lucide-react";
import { useChatStore } from "../store/useChatStore";

function NoChatsFound() {
  const { setActiveTab } = useChatStore();

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6 py-10 text-center">
      <div className="mb-3 inline-flex h-16 w-16 items-center justify-center rounded-full bg-slate-900 border border-slate-700 text-slate-300">
        <MessageCircleIcon className="h-8 w-8" />
      </div>
      <h4 className="text-xl font-semibold text-slate-100">No conversations yet</h4>
      <p className="max-w-sm text-sm leading-6 text-slate-500">
        Add contacts to start chatting on SyncUp. Your active conversations will appear here.
      </p>
      <button
        onClick={() => setActiveTab("contacts")}
        className="rounded-2xl border border-slate-800/70 bg-slate-900/80 px-5 py-2 text-sm text-slate-100 transition hover:bg-slate-900"
        type="button"
      >
        View contacts
      </button>
    </div>
  );
}
export default NoChatsFound;
