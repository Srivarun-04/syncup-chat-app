import { MessageCircleIcon } from "lucide-react";

const NoConversationPlaceholder = () => {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 px-6 py-10 text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-900 border border-slate-700 text-slate-300">
        <MessageCircleIcon className="h-10 w-10" />
      </div>
      <div className="max-w-md space-y-3">
        <h3 className="text-xl font-semibold text-slate-100">Select a contact</h3>
        <p className="text-sm leading-6 text-slate-500">
          Choose someone from your contacts to start a conversation. SyncUp keeps your chats organized and secure.
        </p>
      </div>
    </div>
  );
};

export default NoConversationPlaceholder;
