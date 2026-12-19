export default function AnnouncementBanner() {
  return (
    <section>
      <div className="relative h-[154px] overflow-hidden rounded-xl bg-gradient-to-br from-[#592EFF] to-[#1F192F] p-[11px] text-white">
        <div className="absolute -right-7 -top-11 h-[121px] w-[121px] rounded-full bg-white/10" />

        <div className="relative inline-flex items-center gap-1 rounded bg-white/15 px-2 py-1 text-[6px] font-semibold">
          <span className="h-1 w-1 rounded-full bg-[#FF5656]" />
          UPCOMING EVENT
        </div>

        <h3 className="absolute bottom-[42px] left-[11px] text-[11px] font-semibold leading-[1.35]">
          Live Q&A: Building a
          <br />
          Slow Morning Routine
        </h3>

        <p className="absolute bottom-[26px] left-[11px] text-[8px] text-white/75">
          Sun, Aug 24 · 7:00 PM
        </p>

        <button className="absolute bottom-[10px] left-[11px] rounded-md bg-white px-2 py-1 text-[8px] font-semibold text-[#353241]">
          Set Reminder
        </button>
      </div>

      <div className="mt-2 flex justify-center gap-[3px]">
        <span className="h-[3px] w-[9px] rounded-full bg-[#353241]" />
        <span className="h-[3px] w-[3px] rounded-full bg-[#E2E0E6]" />
        <span className="h-[3px] w-[3px] rounded-full bg-[#E2E0E6]" />
      </div>
    </section>
  );
}