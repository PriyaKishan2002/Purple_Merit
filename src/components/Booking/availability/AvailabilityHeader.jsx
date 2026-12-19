import { useState } from "react";
import { ChevronDown, CalendarDays, DollarSign } from "lucide-react";

export default function AvailabilityHeader({
  onBack,
  onSave,
  saving,
  hasChanges,
  activeTab,
  onTabChange,
}) {
  return (
    <>
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 font-['Geist'] text-[13px] font-medium text-[#5F5F69]"
        >
          <span className="text-lg">←</span>
          Bookings
        </button>

        <div className="flex items-center gap-3">
          <button className="flex h-10 items-center gap-2 rounded-[10px] border border-[#E2E0E6] px-3 font-['Geist'] text-[13px] text-[#353241]">
            <span>◷</span>
            Asia/Kolkata (IST)
            <ChevronDown size={15} />
          </button>

          <button
            onClick={onSave}
            disabled={!hasChanges || saving}
            className={`h-10 w-[146px] rounded-[10px] font-['Geist'] text-[13px] font-semibold ${
              hasChanges
                ? "bg-[#18171D] text-white"
                : "bg-[#E6E3DE] text-[#8A8A96]"
            }`}
          >
            {saving ? "Saving..." : "Save availability"}
          </button>
        </div>
      </div>

      <h1 className="mt-6 font-['Geist'] text-[24px] font-semibold text-[#18171D]">
        Availability & Pricing
      </h1>

      <p className="mt-2 font-['Geist'] text-[14px] text-[#5F5F69]">
        Set when people can book you, and what your calls cost.
      </p>

      {/* Availability / Pricing toggle */}
      <div className="mt-6 inline-flex items-center gap-1 rounded-[14px] border border-[#E2E0E6] bg-white p-[5px]">
        <button
          onClick={() => onTabChange("Availability")}
          className={`flex h-[46px] items-center gap-2 rounded-[10px] px-5 font-['Geist'] text-[14px] font-semibold transition-colors ${
            activeTab === "Availability"
              ? "bg-[#18171D] text-white"
              : "bg-white text-[#5F5F69]"
          }`}
        >
          <CalendarDays size={18} />
          Availability
        </button>

        <button
          onClick={() => onTabChange("Pricing")}
          className={`flex h-[46px] items-center gap-2 rounded-[10px] px-5 font-['Geist'] text-[14px] font-semibold transition-colors ${
            activeTab === "Pricing"
              ? "bg-[#18171D] text-white"
              : "bg-white text-[#5F5F69]"
          }`}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#18171D]">
            <DollarSign size={16} />
          </span>
          Pricing
        </button>
      </div>
    </>
  );
}
