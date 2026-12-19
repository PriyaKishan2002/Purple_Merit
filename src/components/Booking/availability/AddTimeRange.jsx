
import { useState } from "react";
import TimePicker from "./TimePicker";
import Caret from "../../../assets/common/CaretDown.svg";
import { getTimeOptions, toMinutes, hasOverlap, isStartOccupied } from "./timeUtils";

export default function AddTimeRange({ onConfirm, onCancel, ranges }) {
  const [start, setStart] = useState("7:00 PM");
  const [end, setEnd] = useState("9:00 PM");
  const [openPicker, setOpenPicker] = useState("");
  const times = getTimeOptions();

  const startDisabled = (time) => isStartOccupied(time, ranges);
  const endDisabled = (time) => {
    const from = toMinutes(start);
    const to = toMinutes(time);
    return to <= from || hasOverlap(from, to, ranges);
  };

  const valid = toMinutes(end) > toMinutes(start) &&
    !hasOverlap(toMinutes(start), toMinutes(end), ranges);

  return (
    <div className="relative z-30 mt-2 flex h-[42px] w-[284px] items-center gap-[6px] rounded-[10px] bg-[#F3F2F0] px-[6px] py-1">
      <div className="relative">
        <button onClick={() => setOpenPicker(openPicker === "start" ? "" : "start")}
          className="flex h-[34px] w-[92px] items-center justify-between rounded-[8px] border-[1.5px] border-[#18171D] bg-white px-[10px] text-[13px] font-medium text-[#18171D]">
          {start}<img src={Caret} alt="" className="h-3 w-3" />
        </button>
        {openPicker === "start" && (
          <TimePicker selected={start} times={times} isDisabled={startDisabled}
            onSelect={(time) => { setStart(time); setOpenPicker(""); }} />
        )}
      </div>

      <span className="text-[13px] text-[#5F5F69]">–</span>

      <div className="relative">
        <button onClick={() => setOpenPicker(openPicker === "end" ? "" : "end")}
          className="flex h-[33px] w-[92px] items-center justify-between rounded-[8px] border border-[#E6E3DE] bg-white px-[10px] text-[13px] font-medium text-[#18171D]">
          {end}<img src={Caret} alt="" className="h-3 w-3" />
        </button>
        {openPicker === "end" && (
          <TimePicker selected={end} times={times} isDisabled={endDisabled}
            onSelect={(time) => { setEnd(time); setOpenPicker(""); }} />
        )}
      </div>

      <button disabled={!valid} onClick={() => onConfirm(`${start} – ${end}`)}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[#18171D] disabled:opacity-40">
        <span className="block h-[7px] w-[12px] -translate-y-[1px] rotate-[-45deg] border-b-[2px] border-l-[2px] border-white" />
      </button>

      <button onClick={onCancel}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] border border-[#E6E3DE] bg-white text-[17px] text-[#5F5F69]">
        ×
      </button>
    </div>
  );
}
