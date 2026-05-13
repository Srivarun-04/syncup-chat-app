import { useChatStore } from "../store/useChatStore";

function ActiveTabSwitch() {
  const { activeTab, setActiveTab } = useChatStore();

  return (
    <div className="px-5 py-4 flex gap-3">
      {[
        { id: "chats", label: "Chats" },
        { id: "contacts", label: "Contacts" },
      ].map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => setActiveTab(tab.id)}
          className={`inline-flex flex-1 items-center justify-center rounded-2xl border px-4 py-2 text-sm font-medium transition ${
            activeTab === tab.id
              ? "border-cyan-400/60 bg-cyan-500/12 text-cyan-200"
              : "border-slate-800/60 bg-slate-900/80 text-slate-400 hover:border-slate-600 hover:text-slate-100"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
export default ActiveTabSwitch;
