
import { useState } from "react";

const SAME_HOURS_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];

export default function CopyHoursPopup({
  sourceDay,
  sourceRanges,
  days,
  onCancel,
  onCopy,
}) {
  const [selected, setSelected] = useState(["Saturday"]);

  const toggleDay = (name) => {
    setSelected((prev) =>
      prev.includes(name)
        ? prev.filter((day) => day !== name)
        : [...prev, name],
    );
  };

  return (
    <div className="absolute right-0 top-full z-[100] mt-2 w-[280px] rounded-xl border border-[#E6E3DE] bg-white p-4 shadow-[0px_8px_24px_#00000020]">
      <h3 className="text-[14px] font-semibold leading-none text-[#18171D]">
        Copy {sourceDay}’s hours to
      </h3>

      <p className="mt-2 text-[12px] text-[#5F5F69]">
        {sourceRanges.join(", ")}
      </p>

      <div className="mt-3 rounded-lg bg-[#F3F2F0] px-[10px] py-2 text-[12px] leading-4 text-[#353241]">
        Mon, Wed, Thu and Fri already have these hours — nothing to copy there.
      </div>

      <div className="mt-2 space-y-1">
        {days.map((day) => {
          const sameHours = SAME_HOURS_DAYS.includes(day.day);
          const checked = sameHours || selected.includes(day.day);

          return (
            <label
              key={day.day}
              className={`flex h-[26px] items-center gap-2 text-[13px] ${
                sameHours
                  ? "font-medium text-[#8A8A96]"
                  : "font-medium text-[#18171D]"
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                disabled={sameHours || day.day === sourceDay}
                onChange={() => toggleDay(day.day)}
                className={`relative h-[18px] w-[18px] shrink-0 appearance-none rounded-[5px] border ${
                  sameHours
                    ? "cursor-not-allowed border-[#D8D5CF] bg-[#F3F2F0]"
                    : "cursor-pointer border-[#18171D] bg-white checked:bg-[#18171D]"
                } after:absolute after:left-[5px] after:top-[1px] after:h-[10px] after:w-[5px] after:rotate-45 after:border-b after:border-r after:content-[''] ${
                  sameHours
                    ? "after:border-[#BEBDC4]"
                    : "after:border-white"
                } ${!checked ? "after:hidden" : ""}`}
              />

              <span>{day.day}</span>

              {sameHours && (
                <span className="ml-auto text-[11px] font-medium text-[#8A8A96]">
                  Same hours
                </span>
              )}

              {day.day === "Sunday" && (
                <span className="ml-auto text-[11px] font-medium text-[#18171D]">
                  Turns it on
                </span>
              )}
            </label>
          );
        })}
      </div>

      <p className="mt-2 text-[11px] text-[#8A8A96]">
        Replaces the hours on the days you pick.
      </p>

      <div className="mt-3 flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="h-[34px] rounded-lg border border-[#E6E3DE] bg-white px-3 text-[12px] font-semibold text-[#18171D]"
        >
          Cancel
        </button>

        <button
          type="button"
          disabled={!selected.length}
          onClick={() => onCopy(selected)}
          className="h-[34px] rounded-lg bg-[#18171D] px-3 text-[12px] font-semibold text-white disabled:opacity-40"
        >
          Copy to{" "}
          {selected.length === 1
            ? selected[0]
            : `${selected.length} days`}
        </button>
      </div>
    </div>
  );
}
