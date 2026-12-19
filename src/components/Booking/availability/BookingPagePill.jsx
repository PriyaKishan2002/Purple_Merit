
import { useState } from "react";
import globe from "../../../assets/common/Globe.svg";
import arrow from "../../../assets/common/ArrowUpRight.svg";

export default function BookingPagePill() {
  const [copied, setCopied] = useState(false);
  const bookingUrl = "https://creator.link/aisha";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(bookingUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
<div className="fixed bottom-6 right-8 z-50 flex h-[53px] w-[329px] items-center gap-[10px] rounded-full border border-[#E2E0E6] bg-white py-2 pl-4 pr-2 shadow-[0px_8px_24px_#00000024]">      <div className="flex w-[110px] shrink-0 items-center gap-2">
        <img src={globe} alt="" className="h-4 w-4 shrink-0" />
        <div className="flex min-w-0 flex-col gap-[3px]">
          <span className="whitespace-nowrap text-[11px] font-medium leading-[14px] text-[#5F5F69]">
            Your booking page
          </span>
          <span className="whitespace-nowrap text-[13px] font-semibold leading-[17px] text-[#18171D]">
            creator.link/aisha
          </span>
        </div>
      </div>

      <button
        onClick={handleCopy}
        className="flex h-[35px] w-[63px] shrink-0 items-center justify-center rounded-full border border-[#E2E0E6] bg-white text-[13px] font-semibold text-[#18171D]"
      >
        {copied ? "Copied" : "Copy"}
      </button>

      <a
        href={bookingUrl}
        target="_blank"
        rel="noreferrer"
        className="flex h-[35px] w-[84px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#18171D] text-[13px] font-semibold text-white"
      >
        <img src={arrow} alt="" className="h-4 w-4" />
        Open
      </a>
    </div>
  );
}
