import DaySchedule from "./DaySchedule";

export default function WeeklyHours({ days, onUpdate,onCopyHours }) {
  return (
    <section className="min-w-0 rounded-[14px] border border-[#E2E0E6] p-5">
      <div className="mb-5 ">
        <h2 className="text-[16px] font-semibold text-[#18171D]">
          Weekly hours
        </h2>
        <p className="mt-2 max-w-[660px] text-[14px] leading-[21px] text-[#5F5F69]">
          Set when you’re free. Fans and brands book from these hours — you
          approve every request. Brand calls follow your AI agent’s hours while
          it’s on.
        </p>
      </div>

      <div>
        {days.map((day, index) => (
          <DaySchedule
            key={day.day}
            day={day}
            allDays={days}
            onUpdate={(updated) => onUpdate(index, updated)}
            onCopyHours={onCopyHours}
          />
        ))}
      </div>

      <div className="mt-5 rounded-[10px] bg-[#F5F6F9] px-4 py-3 text-[13px] leading-5 text-[#353241]">
        Changes to your hours only apply to new bookings — calls already booked
        won’t change. Every request needs your approval, and unanswered requests
        expire after 48h or 2h before the call.
      </div>
    </section>
  );
}
