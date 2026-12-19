export default function TimePicker({ selected, onSelect, times, isDisabled }) {
  return (
    <div className="absolute left-0 top-full z-50 mt-1 w-[190px] rounded-[10px] border border-[#E6E3DE] bg-white px-[6px] pb-[10px] pt-[6px] shadow-[0px_8px_24px_#00000024]">
      <div className="max-h-[190px] space-y-[2px] overflow-y-auto">
        {times.map((time) => {
          const disabled = isDisabled(time);
          const active = selected === time;

          return (
            <button
              key={time}
              disabled={disabled}
              onClick={() => onSelect(time)}
              className={`flex h-[30px] w-full items-center justify-between rounded-[6px] px-2 text-left text-[12px]
    ${
      disabled
        ? "cursor-not-allowed text-[#BEBDC4]"
        : active
          ? "bg-[#F3F2F0] font-semibold text-[#18171D]"
          : "text-[#18171D] hover:bg-[#F3F2F0]"
    }`}
            >
              <span>{time}</span>
              <span className="ml-auto flex w-5 shrink-0 justify-end">
                {disabled ? "In use" : active ? "✓" : ""}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mb-2 mt-2 h-px bg-[#E6E3DE]" />
      <p className="px-1 text-[11px] leading-[14px] text-[#8A8A96]">
        Times already in your hours are greyed out.
      </p>
    </div>
  );
}
