
import { useEffect, useState } from "react";
import { Video, X } from "lucide-react";

const MOCK_CALL = {
  name: "Kabir Singh",
  type: "Video",
  duration: "30 min",
};

export default function UpcomingCallNotification({
  call = MOCK_CALL,
  onOpenLobby,
  startAfterMs = 15000,
}) {
  const [status, setStatus] = useState("upcoming");
  const [visible, setVisible] = useState(true);
  const [reminderKey, setReminderKey] = useState(0);

  useEffect(() => {
    if (status !== "upcoming" || !visible) return;

    const timer = setTimeout(() => {
      setStatus("live");
    }, startAfterMs);

    return () => clearTimeout(timer);
  }, [status, visible, startAfterMs, reminderKey]);

  const handleRemindLater = () => {
    setVisible(false);

    setTimeout(() => {
      setVisible(true);
      setReminderKey((key) => key + 1);
    }, 5 * 60 * 1000);
  };

  const handleDismiss = () => {
    setVisible(false);
  };

  if (!visible) return null;

  const isLive = status === "live";

  return (
    <div className="fixed right-6 top-6 z-[200] w-[360px] rounded-[16px] border border-[#E2E0E6] bg-white p-4 font-['Geist'] shadow-[0px_12px_32px_0px_#0000002E]">
      {/* Close button */}
      <button
        onClick={handleDismiss}
        aria-label="Close notification"
        className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full font-['Geist'] text-[#8A8A96] hover:bg-[#F5F6F9]"
      >
        <X size={16} />
      </button>

      {/* Avatar and call details */}
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F6F9] font-['Geist'] text-[15px] font-semibold leading-none text-[#353241]">
          K
        </div>

        <div className="flex h-[76px] w-[250px] flex-col gap-[3px] pr-5 font-['Geist']">
          <div className="flex items-center gap-[6px]">
            {isLive && (
              <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-[#D94848]" />
            )}

            <p
              className={`text-[11px] font-semibold leading-none tracking-[0.4px] ${
                isLive ? "text-[#BE2828]" : "text-[#5F5F69]"
              }`}
            >
              {isLive ? "LIVE NOW" : "STARTS IN 10 MIN"}
            </p>
          </div>

          <p className="font-['Geist'] text-[15px] font-semibold leading-[18px] text-[#18171D]">
            {isLive
              ? "Kabir is waiting — your call has started"
              : "Your call with Kabir is coming up"}
          </p>

          <p className="font-['Geist'] text-[12px] font-normal leading-[15px] text-[#5F5F69]">
            {call.name} · {call.type} · {call.duration}
          </p>
        </div>
      </div>

      {/* Actions */}
      {isLive ? (
        <div className="mt-3 flex items-center gap-2 font-['Geist']">
          <button
            onClick={handleDismiss}
            className="flex h-[35px] w-[160px] items-center justify-center rounded-[10px] border border-[#E2E0E6] bg-white px-[14px] font-['Geist'] text-[12px] font-semibold text-[#18171D]"
          >
            Dismiss
          </button>

          <button
            onClick={onOpenLobby}
            className="flex h-[33px] w-[158px] items-center justify-center gap-2 rounded-[10px] bg-[#D94848] px-[14px] font-['Geist'] text-[12px] font-semibold text-white"
          >
            <Video size={14} />
            Join call
          </button>
        </div>
      ) : (
        <div className="mt-3 flex items-center gap-2 font-['Geist']">
          <button
            onClick={onOpenLobby}
            className="flex h-[33px] w-[158px] items-center justify-center gap-2 rounded-[10px] bg-[#18171D] px-[14px] font-['Geist'] text-[12px] font-semibold text-white"
          >
            <Video size={14} />
            Open lobby
          </button>

          <button
            onClick={handleRemindLater}
            className="flex h-[35px] w-[160px] items-center justify-center rounded-[10px] border border-[#E2E0E6] bg-white px-[14px] font-['Geist'] text-[12px] font-medium text-[#18171D]"
          >
            Remind me in 5 min
          </button>
        </div>
      )}
    </div>
  );
}
