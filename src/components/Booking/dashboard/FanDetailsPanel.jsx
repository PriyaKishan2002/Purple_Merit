
import { X, Video, CalendarDays, Wallet } from "lucide-react";

export default function FanDetailsPanel({
  booking,
  onClose,
  onAccept,
  onDecline,
}) {
  if (!booking) return null;

  return (
    <div className="fixed inset-0 z-50 font-[Geist]">
      {/* Subtle background overlay */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/10"
      />

      {/* Right side panel */}
      <div className="absolute right-0 top-0 flex h-full w-[500px] max-w-full flex-col gap-5 overflow-y-auto rounded-l-[16px] bg-white p-7 shadow-[-8px_0px_32px_0px_#00000029]">
        
        {/* Fan header */}
        <div className="flex h-[72px] shrink-0 items-center gap-[14px]">
          <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[#F5F6F9] text-[16px] font-semibold text-[#353241]">
            {booking.name.split(" ").map((n) => n[0]).join("")}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-semibold text-[#18171D]">
              {booking.name}
            </p>
            <p className="text-[12px] text-[#5F5F69]">
              @{booking.username} · Fan since Aug 2026
            </p>
            <p className="mt-1 text-[11px] text-[#5F5F69]">
              First time booking · Respond in {booking.respondIn}
            </p>
          </div>

          <button onClick={onClose} className="self-start text-[#8A8A96]">
            <X size={18} />
          </button>
        </div>

        <div className="h-px w-full shrink-0 bg-[#E2E0E6]" />

        {/* Booking information */}
        <div className="flex w-full shrink-0 flex-col gap-[14px]">
          
          {/* Call type */}
          <div className="flex h-9 items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F6F9]">
              <Video size={16} className="text-[#353241]" />
            </div>
            <div>
              <p className="text-[12px] text-[#5F5F69]">Call</p>
              <p className="text-[14px] font-semibold leading-none text-[#18171D]">
                {booking.type} call · {booking.duration}
              </p>
            </div>
          </div>

          {/* Date and time */}
          <div className="flex min-h-[55px] items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F6F9]">
              <CalendarDays size={16} className="text-[#353241]" />
            </div>
            <div className="min-w-0">
              <p className="text-[14px] font-semibold text-[#18171D]">
                {booking.date} IST
              </p>
              <p className="mt-1 text-[12px] text-[#8A8A96]">
                1 other request for this time — the first one you accept gets the slot
              </p>
            </div>
          </div>

          {/* Payment */}
          <div className="flex min-h-[55px] items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F6F9]">
              <Wallet size={16} className="text-[#353241]" />
            </div>
            <div>
              <p className="text-[12px] text-[#5F5F69]">Payment</p>
              <p className="text-[14px] font-semibold text-[#18171D]">
                {booking.price} paid
              </p>
              <p className="mt-1 text-[11px] text-[#8A8A96]">
                Held safely until you accept. Refunded to {booking.name.split(" ")[0]} automatically if you decline.
              </p>
            </div>
          </div>
        </div>

        {/* Fan message */}
        <div className="flex min-h-[92px] w-full shrink-0 flex-col gap-[6px] rounded-[12px] bg-[#F5F6F9] px-4 py-[14px]">
          <p className="text-[12px] font-semibold text-[#5F5F69]">
            Message from {booking.name.split(" ")[0]}
          </p>
          <p className="text-[14px] leading-[20px] text-[#353241]">
            “Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.”
          </p>
        </div>

        {/* Bottom actions */}
        <div className="mt-auto flex shrink-0 justify-end gap-3 border-t border-[#E2E0E6] pt-5">
          <button
            onClick={onDecline}
            className="h-[42px] rounded-lg border border-[#D94848] px-6 text-[13px] font-semibold text-[#D94848]"
          >
            Decline
          </button>
          <button
            onClick={onAccept}
            className="h-[42px] rounded-lg bg-[#18171D] px-6 text-[13px] font-semibold text-white"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
