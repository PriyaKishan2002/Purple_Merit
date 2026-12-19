import { CalendarDays } from "lucide-react";

export default function DashboardHeader({ onManage }) {
  return (
    <div className="flex items-start justify-between">
      <div>
        <h1 className="text-[20px] font-semibold text-[#18171D]">Bookings</h1>
        <p className="mt-1 text-[12px] text-[#777681]">
          Manage 1:1 call requests from fans and brands, and your upcoming
          calls.
        </p>
      </div>
      <button
        onClick={onManage}
        className="flex h-[34px] items-center gap-2 rounded-lg border border-[#E2E0E6] px-3 text-[11px] font-semibold text-[#18171D]"
      >
        <CalendarDays size={13} />
        Manage availability & Pricing
      </button>
    </div>
  );
}
