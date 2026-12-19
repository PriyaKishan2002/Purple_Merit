
import { Video, Phone } from "lucide-react";

export default function UpcomingCallRow({ call, onAction }) {
  const CallIcon = call.type === "Video" ? Video : Phone;

  return (
    <div className="flex min-h-0 flex-1 w-full items-center gap-4 border-b border-[#E2E0E6] px-5 py-4 last:border-b-0">
      <div
        className={`flex h-[54px] w-[56px] shrink-0 flex-col items-center justify-center gap-[2px] rounded-[10px] py-2 ${
          call.today ? "bg-[#18171D] text-white" : "bg-[#F5F6F9] text-black"
        }`}
      >
        <span className="text-[10px] font-semibold uppercase leading-none tracking-[0.5px]">
          {call.day}
        </span>
        <span className="text-[18px] font-semibold leading-none">
          {call.date}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-semibold text-[#18171D]">
          {call.name}
        </p>
        <div className="mt-1 flex items-center gap-2 text-[11px] text-[#5F5F69]">
          <CallIcon size={12} />
          <span>{call.time}</span>
          <span>·</span>
          <span>{call.type}</span>
          <span>·</span>
          <span>{call.duration}</span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-4">
        <span className="text-[13px] font-semibold text-[#18171D]">
          {call.price}
        </span>
        <button
  onClick={onAction}
  className={`inline-flex h-8 items-center gap-1 rounded-lg border px-3 text-[11px] font-semibold ${
    call.today
      ? "border-[#18171D] bg-[#18171D] text-white"
      : "border-[#E2E0E6] bg-white text-[#18171D]"
  }`}
>
  {call.today && <CallIcon size={12} />}
  {call.today ? "Join" : "Details"}
</button>
      </div>
    </div>
  );
}
