import { useState, useRef } from "react";
import { LogOutIcon, VolumeOffIcon, Volume2Icon } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";

const mouseClickSound = new Audio("/sounds/mouse-click.mp3");

function ProfileHeader() {
  const { logout, authUser, updateProfile } = useAuthStore();
  const { isSoundEnabled, toggleSound } = useChatStore();
  const [selectedImg, setSelectedImg] = useState(null);

  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onloadend = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

  return (
    <div className="px-6 py-4 border-b border-slate-700/40 bg-slate-950/90">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            className="group relative rounded-full overflow-hidden border border-slate-700/50 bg-slate-900/80 shadow-[0_16px_40px_rgba(0,0,0,0.25)] transition hover:ring-2 hover:ring-cyan-400/30"
            onClick={() => fileInputRef.current.click()}
            type="button"
          >
            <img
              src={selectedImg || authUser.profilePic || "/avatar.png"}
              alt="User avatar"
              className="h-14 w-14 object-cover"
            />
            <span className="sr-only">Change avatar</span>
          </button>

          <div className="min-w-0">
            <h3 className="text-base font-semibold text-slate-100 truncate">{authUser.fullName}</h3>
            <p className="text-xs text-slate-500">Online</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-700/60 bg-slate-900/80 text-slate-300 transition hover:bg-slate-900 hover:text-slate-100"
            onClick={() => {
              mouseClickSound.currentTime = 0;
              mouseClickSound.play().catch((error) => console.log("Audio play failed:", error));
              toggleSound();
            }}
            type="button"
          >
            {isSoundEnabled ? <Volume2Icon className="w-4 h-4" /> : <VolumeOffIcon className="w-4 h-4" />}
          </button>
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-700/60 bg-slate-900/80 text-slate-300 transition hover:bg-slate-900 hover:text-slate-100"
            onClick={logout}
            type="button"
          >
            <LogOutIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleImageUpload}
        className="hidden"
      />
    </div>
  );
}
export default ProfileHeader;
