import { useState } from "react";
import AddTimeRange from "./AddTimeRange";
import CopyHoursPopup from "./CopyHours";
export default function DaySchedule({ day, onUpdate,allDays,onCopyHours }) {
  const [adding, setAdding] = useState(false);
  const [copying, setCopying] = useState(false);
  const usedTimes = day.ranges.flatMap((range) =>
    range.split(" – ").map((time) => time.trim()),
  );

  const addRange = (range) => {
    onUpdate({
      ...day,
      ranges: [...day.ranges, range],
    });
    setAdding(false);
  };

  return (
    <div
      className={`relative flex w-full flex-col gap-2 border-b border-[#F0EEEB] px-0 py-3 ${
        adding ? "min-h-[107px]" : "min-h-[57px]"
      }`}
    >
      <div className="flex w-full items-center gap-4">
        <div className="relative h-5 w-5 shrink-0">
          <input
            type="checkbox"
            checked={day.enabled}
            disabled={day.day === "Sunday"}
            onChange={(e) => onUpdate({ ...day, enabled: e.target.checked })}
            className="h-5 w-5 cursor-pointer appearance-none rounded-[5px] border border-[#D8D5CF] bg-white checked:border-[#18171D] checked:bg-[#18171D] disabled:cursor-not-allowed disabled:border-[#E6E3DE] disabled:bg-[#F3F2F0]"
          />

          {day.enabled && day.day !== "Sunday" && (
            <span className="pointer-events-none absolute left-[5px] top-[5px] h-[6px] w-[10px] rotate-[-45deg] border-b border-l border-white" />
          )}
        </div>
        <span
          className={`w-[88px] text-sm font-semibold ${
            day.day === "Sunday" ? "text-[#8A8A96]" : "text-[#18171D]"
          }`}
        >
          {day.day}
        </span>

        <div className="flex flex-1 items-center gap-2">
          {day.day === "Sunday" ? (
            <span className="text-[13px] font-medium text-[#8A8A96]">
              Unavailable
            </span>
          ) : (
            <>
              {day.ranges.map((range, index) => (
                <span
                  key={`${range}-${index}`}
                  className="whitespace-nowrap rounded-lg border border-[#E6E3DE] bg-white px-3 py-[7px] text-[13px] font-medium text-[#18171D]"
                >
                  {range}
                </span>
              ))}

              <button
                type="button"
                onClick={() => setAdding(true)}
                disabled={adding}
                className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-lg border border-[#E6E3DE] text-[18px] text-[#18171D]"
              >
                +
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          disabled={adding || day.day === "Sunday"}
          onClick={() => setCopying(true)}
          className={`shrink-0 text-[12px] ${
            adding || day.day === "Sunday"
              ? "font-medium text-[#8A8A96]"
              : "font-semibold text-[#18171D]"
          }`}
        >
          Copy
        </button>
      </div>

      {adding && day.enabled && (
        <div className="ml-[142px]">
          <AddTimeRange
            ranges={day.ranges}
            onConfirm={addRange}
            onCancel={() => setAdding(false)}
          />
        </div>
      )}
      {copying && (
        <CopyHoursPopup
          sourceDay={day.day}
          sourceRanges={day.ranges}
          days={allDays}
          onCancel={() => setCopying(false)}
          onCopy={(selectedDays) => {
            onCopyHours(day.ranges, selectedDays);
            setCopying(false);
          }}
        />
      )}
    </div>
  );
}
