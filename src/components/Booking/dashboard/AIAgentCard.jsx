import sparkle from "../../../assets/common/Sparkle.svg";
import { ChevronRight } from "lucide-react";

export default function AIAgentCard({ onViewAll }) {
  return (
    <div className="flex h-[60px] w-full items-center gap-3 rounded-[12px] border border-[#E2E0E6] bg-white px-4 py-3">
      <img
        src={sparkle}
        alt=""
        className="h-4 w-4 shrink-0"
      />

      <div className="min-w-0 flex-1">
        <p className="font-[Geist] text-[13px] font-medium text-[#18171D]">
          Your AI agent spoke with 2
          <br />
          brands — Zomato and Lenskart
        </p>
      </div>

      <button
        onClick={onViewAll}
        className="shrink-0 inline-flex gap-1 items-center font-[Geist] text-[13px] font-semibold text-[#353241]"
      >
        View all
           <ChevronRight size={13} />
      </button>
    </div>
  );
}