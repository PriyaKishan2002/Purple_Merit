
import { Video, Phone, CalendarDays ,ChevronRight} from "lucide-react";

export default function BookingRequestCard({
  booking,
  onAccept,
  onDecline,
  onViewDetails,
}) {
  const CallIcon = booking.type === "Video" ? Video : Phone;

  return (
    <div className="flex h-[170px] w-full flex-col gap-[14px] rounded-[14px] border border-[#E2E0E6] bg-white p-5">
      <div className="flex h-[43px] w-full items-start justify-between">
        <div className="flex h-[43px] w-[536px] flex-col gap-1">
          <div className="flex h-[22px] items-center gap-2">
            <p className="text-[15px] font-semibold text-[#18171D] font-[Geist]">
              {booking.name}
            </p>

            <div className="flex items-center font-medium gap-1 text-[11px] text-[#353241] font-[Geist]">
              <CallIcon size={13} />
              <span>{booking.type}</span>
              <span>·</span>
              <span>{booking.duration}</span>
            </div>
          </div>

          <p className="text-[13px] font-normal text-[#5F5F69] font-[Geist]">
            @{booking.username} · {booking.description}
          </p>
        </div>

        <div className="text-right">
          <p className="text-[15px] font-semibold text-[#18171D] font-[Geist]">
            {booking.price}
          </p>
          <span className="mt-1 inline-block rounded-full bg-[#FFF5E5] px-2 py-1 text-[9px] text-[#B78332] font-[Geist]">
            Respond in {booking.respondIn}
          </span>
        </div>
      </div>

      <div className="flex h-[17px] w-full items-center gap-2 font-medium text-[13px] text-[#353241] font-[Geist]">
        <CalendarDays size={13} />
        <span>{booking.date}</span>
      </div>

      <div className="flex items-center justify-between">
        <button onClick={onViewDetails} className="inline-flex items-center gap-1 text-[13px] font-medium text-[#353241] font-[Geist]">
          View details 
          <ChevronRight size={13} />
        </button>

        <div className="flex gap-2">
          <button
            onClick={onDecline}
            className="h-8 rounded-lg font-[Geist] border border-[#E2E0E6] px-3 text-[11px] font-semibold"
          >
            Decline
          </button>
          <button
            onClick={onAccept}
            className="h-8 rounded-lg font-[Geist] bg-[#18171D] px-3 text-[11px] font-semibold text-white"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
