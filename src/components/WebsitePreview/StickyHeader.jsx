import Share from "../../assets/icons/Share.svg";

export default function StickyHeader() {
  return (
    <header className="flex h-10 items-center justify-between border-b border-[#E2E0E6] bg-white px-[22px]">
      <nav className="flex items-center gap-5 text-[9px] font-semibold">
        <span className="text-[#353241]">Home</span>
        <span className="text-[#5F5F69]">Exclusive</span>
      </nav>

      <div className="flex items-center gap-3 text-[9px] font-semibold">
        <span className="text-[#353241]">Log In</span>
        <button className="rounded-md bg-[#592EFF] px-3 py-2 text-white">
          Join
        </button>

        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FAFAF8]">
          <img src={Share} alt="Share" className="h-3 w-3 object-contain" />
        </div>
      </div>
    </header>
  );
}