import { useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  X,
  AlertTriangle,
  Video,
  Phone,
} from "lucide-react";

const existingUnavailable = [15, 16, 17, 18];

export default function UnavailableDaysModal({ onClose, onAdd }) {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 9, 1));
  const [startDate, setStartDate] = useState(new Date(2026, 9, 20));
  const [endDate, setEndDate] = useState(new Date(2026, 9, 22));
  const [note, setNote] = useState("Goa shoot");

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const monthName = currentMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startingDay = (firstDay.getDay() + 6) % 7;
  const totalCells = Math.ceil((startingDay + daysInMonth) / 7) * 7;

  const dates = Array.from({ length: totalCells }, (_, index) => {
    const day = index - startingDay + 1;
    return day > 0 && day <= daysInMonth ? day : null;
  });

  const isSameDay = (a, b) =>
    a &&
    b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  const isSelected = (date) => {
    if (!date || !startDate) return false;

    const current = new Date(year, month, date);

    return current >= startDate && (!endDate || current <= endDate);
  };

  const isStart = (date) =>
    date && isSameDay(new Date(year, month, date), startDate);

  const isEnd = (date) =>
    date && isSameDay(new Date(year, month, date), endDate);

  const isUnavailable = (date) =>
    year === 2026 && month === 9 && existingUnavailable.includes(date);

  const isPastDate = (date) => year === 2026 && month === 9 && date <= 11;

  const handleDateClick = (day) => {
    if (!day || isPastDate(day) || isUnavailable(day)) return;

    const clicked = new Date(year, month, day);

    if (!startDate || (startDate && endDate)) {
      setStartDate(clicked);
      setEndDate(null);
      return;
    }

    if (clicked < startDate) {
      setStartDate(clicked);
      setEndDate(null);
    } else {
      setEndDate(clicked);
    }
  };

  const changeMonth = (direction) => {
    setCurrentMonth(new Date(year, month + direction, 1));
  };

  const formatDate = (date) =>
    date?.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });

  const selectedDays =
    startDate && endDate
      ? Math.round((endDate - startDate) / 86400000) + 1
      : startDate
        ? 1
        : 0;

  const summary =
    startDate && endDate
      ? `${formatDate(startDate)} – ${formatDate(endDate)} · ${selectedDays} days unavailable`
      : startDate
        ? `${formatDate(startDate)} · Select an end date`
        : "Select unavailable dates";

  const handleAdd = () => {
    onAdd?.({
      startDate,
      endDate: endDate || startDate,
      note,
    });
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-start justify-center overflow-y-auto bg-black/40 px-4 py-[60px] font-['Geist']">
      <div className="relative flex min-h-[793px] w-[560px] max-w-full flex-col gap-[18px] rounded-[18px] border border-[#E6E3DE] bg-white p-7 shadow-[0px_12px_40px_#00000033]">
        {/* Header */}
        <div className="relative">
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-0 top-0 flex h-7 w-7 items-center justify-center text-[#8A8A96] hover:bg-[#F5F6F9] rounded-full"
          >
            <X size={15} />
          </button>

          <h2 className="text-[20px] font-semibold leading-6 text-[#18171D]">
            Add unavailable days
          </h2>

          <p className="mt-2 pr-8 text-[13px] font-normal leading-[19px] text-[#5F5F69]">
            Pick the days you're not available. No one can book you on these
            days.
          </p>
        </div>

        {/* Calendar */}
        <div className="h-[312px] w-full rounded-[12px] border border-[#E6E3DE] p-4">
          {/* Month navigation */}
          <div className="mb-4 flex h-6 items-center justify-between">
            <button
              onClick={() => changeMonth(-1)}
              aria-label="Previous month"
              className="flex h-7 w-7 items-center justify-center rounded-md text-[#353241] hover:bg-[#F5F6F9]"
            >
              <ChevronLeft size={14} />
            </button>

            <h3 className="text-[14px] font-semibold text-[#18171D]">
              {monthName}
            </h3>

            <button
              onClick={() => changeMonth(1)}
              aria-label="Next month"
              className="flex h-7 w-7 items-center justify-center rounded-md text-[#353241] hover:bg-[#F5F6F9]"
            >
              <ChevronRight size={14} />
            </button>
          </div>

          {/* Weekdays */}
          <div className="grid grid-cols-7">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day) => (
              <div
                key={day}
                className="flex h-6 items-center justify-center text-[11px] font-medium text-[#8A8A96]"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Dates */}
          <div className="mt-1 grid grid-cols-7">
            {dates.map((day, index) => {
              const selected = isSelected(day);
              const start = isStart(day);
              const end = isEnd(day);
              const unavailable = day && isUnavailable(day);
              const past = day && isPastDate(day);

              return (
                <div
                  key={index}
                  className={`flex h-9 items-center justify-center ${
                    selected && !start && !end ? "bg-[#E2E0E6]" : ""
                  } ${start && !end ? "rounded-l-full bg-[#18171D]" : ""} ${
                    end && !start ? "rounded-r-full bg-[#18171D]" : ""
                  } ${start && end ? "rounded-full bg-[#18171D]" : ""}`}
                >
                  {day && (
                    <button
                      disabled={past || unavailable}
                      onClick={() => handleDateClick(day)}
                      className={`flex h-9 w-full items-center justify-center rounded-full text-[13px] font-medium transition-colors ${
                        start || end
                          ? "bg-[#18171D] text-white"
                          : selected
                            ? "bg-[#E2E0E6] text-[#18171D]"
                            : unavailable || past
                              ? "cursor-not-allowed text-[#BEBDC4]"
                              : "text-[#18171D] hover:bg-[#F3F2F0]"
                      }`}
                    >
                      {day}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected dates summary */}
        <div className="flex h-[37px] w-full items-center gap-2 rounded-[10px] border border-[#E6E3DE] px-3">
          <CalendarDays size={14} className="shrink-0 text-[#353241]" />
          <p className="text-[13px] font-semibold text-[#18171D]">{summary}</p>
        </div>

        {/* Optional note */}
        <div className="flex w-full flex-col gap-[6px]">
          <label className="text-[12px] font-semibold text-[#353241]">
            Note for yourself (optional)
          </label>

          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Add a note"
            className="h-10 w-full rounded-[10px] border border-[#E6E3DE] bg-white px-3 text-[14px] font-normal text-[#18171D] outline-none placeholder:text-[#8A8A96] focus:border-[#353241]"
          />
        </div>

        {/* Affected calls */}
        <div className="flex w-full flex-col gap-[10px] rounded-[12px] bg-[#FFF4E5] p-[14px]">
          <p className="text-[13px] font-semibold text-[#B06810]">
            2 booked calls fall on these days
          </p>

          <div className="flex flex-wrap items-center gap-1">
            <span className="text-[13px] font-semibold text-[#18171D]">
              Ananya Rao
            </span>
            <span className="text-[12px] text-[#5F5F69]">
              Wed, Oct 21 · 6:00 PM · Voice
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            <span className="text-[13px] font-semibold text-[#18171D]">
              Mamaearth
            </span>
            <span className="text-[12px] text-[#5F5F69]">
              Thu, Oct 22 · 2:00 PM · Video
            </span>
          </div>

          <p className="text-[11px] font-normal leading-[16px] text-[#8A5A20]">
            These calls stay booked. If you can’t make one, cancel it from
            Upcoming — they’ll get your booking link to pick another time.
          </p>
        </div>

        {/* Footer */}
        <div className="mt-auto flex h-[42px] w-full gap-2">
          <button
            onClick={onClose}
            className="h-[42px] flex-1 rounded-[10px] border border-[#E6E3DE] bg-white px-4 text-[13px] font-semibold text-[#353241] hover:bg-[#F9F9F8]"
          >
            Cancel
          </button>

          <button
            onClick={handleAdd}
            disabled={!startDate}
            className="h-[42px] flex-1 rounded-[10px] border border-[#18171D] bg-[#18171D] px-4 text-[13px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Add unavailable days
          </button>
        </div>
      </div>
    </div>
  );
}
