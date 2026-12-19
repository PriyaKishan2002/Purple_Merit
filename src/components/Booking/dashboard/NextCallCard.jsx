
import { Video } from "lucide-react";

export default function NextCallCard({ call, onJoin }) {
  const isLive = call.live;

  return (
    <div className="flex h-[191px] w-full flex-col gap-[14px] rounded-[14px] bg-[#18171D] p-5 font-[Geist] text-white">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-[#34333A] px-2 py-1 text-[11px] font-medium text-[#C8C7D0]">
          {isLive ? "Live now" : "Next call"}
        </span>

        <span className="text-[12px] font-normal text-[#C8C7D0]">
          {isLive ? "Started 2 min ago" : call.countdown}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#45444C] text-[12px]">
          {call.name.charAt(0)}
        </div>

        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-white">
            {call.name}
          </p>
          <p className="mt-1 text-[12px] font-normal text-[#C8C7D0]">
            Today · {call.time} · {call.type} · {call.duration}
          </p>
        </div>
      </div>

      <button
        onClick={onJoin}
        className={`flex h-8 w-full shrink-0 items-center justify-center gap-2 rounded-lg text-[11px] font-semibold ${
          isLive
            ? "bg-[#D94848] text-white"
            : "bg-white text-[#18171D]"
        }`}
      >
        <Video size={13} />
        {isLive ? "Join now" : "Join call"}
      </button>

      <p className="text-[11px] font-normal text-[#8A8A96]">
        {isLive
          ? "Kabir is waiting for you"
          : "Check your camera and mic in the lobby before joining."}
      </p>
    </div>
  );
}
