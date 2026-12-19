
import { useState } from "react";
import { X, Wallet } from "lucide-react";

const reasons = [
  "I'm not available",
  "Not something I offer",
  "Fully booked this week",
  "Other",
];

export default function DeclineBookingModal({
  booking,
  onCancel,
  onConfirm,
}) {
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const [sendLink, setSendLink] = useState(false);

  if (!booking) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 font-[Geist]">
      <div className="flex h-[542px] w-[560px] max-w-[95vw] flex-col gap-[18px] rounded-[18px] bg-white p-7 shadow-[0px_8px_24px_0px_#00000033]">

        {/* Header */}
        <div className="flex h-[45px] shrink-0 items-center gap-3">
          <button onClick={onCancel} className="text-[#5F5F69]">
            <X size={20} />
          </button>
          <div className="min-w-0">
            <h2 className="text-[19px] font-semibold text-[#18171D]">
              Decline {booking.name}’s request?
            </h2>
            <p className="text-[12px] text-[#5F5F69]">
              {booking.date} · {booking.type} · {booking.duration} · {booking.price}
            </p>
          </div>
        </div>

        {/* Reason */}
        <div className="flex h-[99px] shrink-0 flex-col gap-2">
          <p className="text-[13px] font-semibold text-[#353241]">Reason</p>
          <div className="flex flex-wrap gap-2">
            {reasons.map((item) => (
              <button
                key={item}
                onClick={() => setReason(item)}
                className={`h-[31px] rounded-full border px-3 text-[12px] font-medium ${
                  reason === item
                    ? "border-[#18171D] bg-[#18171D] text-white"
                    : "border-[#E2E0E6] bg-white text-[#353241]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Message */}
        <div className="flex shrink-0 flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-semibold text-[#353241]">
              Message for {booking.name.split(" ")[0]}
            </span>
            <span className="text-[13px] text-[#8A8A96]">(optional)</span>
            <span className="ml-auto text-[11px] text-[#8A8A96]">
              Priya will see this. A short note on why helps.
            </span>
          </div>

          <div className="flex h-[91px] flex-col rounded-[10px] border-[1.5px] border-[#18171D] bg-white px-[14px] pb-[10px] pt-3">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value.slice(0, 300))}
              maxLength={300}
              placeholder="e.g. “So sorry Priya, I’m travelling that day — would love to chat another time!”"
              className="min-h-0 flex-1 resize-none font-[Geist] text-[12px] text-[#353241] outline-none placeholder:text-[#8A8A96]"
            />
            <p className="text-right text-[10px] text-[#8A8A96]">
              {message.length}/300
            </p>
          </div>
        </div>

        {/* Booking link */}
        <div className="flex shrink-0 flex-col gap-1">
          <label className="flex h-[36px] cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={sendLink}
              onChange={(e) => setSendLink(e.target.checked)}
              className="h-4 w-4 accent-[#18171D]"
            />
            <span className="text-[14px] font-medium text-[#18171D]">
              Send my booking link so {booking.name.split(" ")[0]} can pick another time
            </span>
          </label>
          <p className="pl-6 text-[12px] text-[#5F5F69]">
            They’ll see your open times for the next 30 days.
          </p>
        </div>

        {/* Refund note */}
        <div className="flex h-[37px] shrink-0 items-center gap-2 rounded-[10px] bg-[#F5F6F9] px-3">
          <Wallet size={16} className="shrink-0 text-[#353241]" />
          <p className="text-[12px] text-[#353241]">
            {booking.name.split(" ")[0]} gets their {booking.price} back automatically. The slot opens up for others.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-auto flex shrink-0 justify-end gap-3">
          <button
            onClick={onCancel}
            className="h-[37px] rounded-lg border border-[#E2E0E6] bg-white px-5 text-[13px] font-semibold text-[#18171D]"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm({ reason, message, sendLink })}
            className="h-[37px] rounded-lg bg-[#D94848] px-5 text-[13px] font-semibold text-white"
          >
            Decline Request
          </button>
        </div>
      </div>
    </div>
  );
}
