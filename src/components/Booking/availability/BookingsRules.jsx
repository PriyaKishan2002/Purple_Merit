import { ChevronDown } from "lucide-react";

const settings = [
  { key: "break", label: "Break between calls" },
  { key: "notice", label: "Notice before a booking" },
  { key: "ahead", label: "Book up to" },
];

const defaults = {
  break: "15 min",
  notice: "24 hrs",
  ahead: "30 days",
};

export default function BookingRules({ rules, onChange }) {
  return (
    <section className="font-geist rounded-[14px] border border-[#E2E0E6] p-5">
      <h3 className="text-[15px] font-semibold text-[#18171D]">
        Booking rules
      </h3>

      <p className="mt-2 text-[12px] leading-[19px] text-[#5F5F69]">
        Recommended settings — most creators keep these.
      </p>

      <div className="mt-4 space-y-4">
        {settings.map((setting) => (
          <div
            key={setting.key}
            className="flex items-center justify-between gap-3"
          >
            <span className="text-[13px] font-medium text-[#353241]">
              {setting.label}
            </span>

            <button
              type="button"
              className="flex h-[36px] min-w-[100px] items-center justify-between gap-3 rounded-lg bg-[#F3F2F0] px-3 text-[13px] font-medium text-[#18171D]"
            >
              {rules[setting.key]}
              <ChevronDown size={15} strokeWidth={1.8} />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onChange(defaults)}
        className="mt-5 text-[12px] font-semibold text-[#353241]"
      >
        Reset to recommended
      </button>
    </section>
  );
}