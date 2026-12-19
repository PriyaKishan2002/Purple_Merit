import { useState } from "react";
import { X } from "lucide-react";
import UnavailableDaysModal from "../modals/UnavailableDaysModal";

export default function UnavailableDays() {
  const [showModal, setShowModal] = useState(false);

  return (
    <section className="font-geist rounded-[14px] border border-[#E2E0E6] p-5">
      <h3 className="text-[15px] font-semibold text-[#18171D]">
        Unavailable days
      </h3>

      <p className="mt-2 text-[12px] leading-[19px] text-[#5F5F69]">
        No one can book you on these days. If your AI agent is on, it still
        takes brand calls.
      </p>

      <div className="mt-4 flex h-[55px] items-center justify-center rounded-[10px] bg-[#F3F2F0] px-3">
        <div className="flex flex-col justify-center items-center">
          <span className="text-[10px] font-semibold  tracking-wide text-[#8A8A96]">
            OCT
          </span>
          <span className="text-[15px] font-semibold leading-[19px] text-[#18171D]">
            15 – 18
          </span>
        </div>

        <div className="flex-1 px-3">
          <p className="text-[13px] font-semibold text-[#353241]">
            Travelling
          </p>
          <p className="text-[11px] text-[#8A8A96]">
            Unavailable all day
          </p>
        </div>

        <X size={16} strokeWidth={2} className="text-[#8A8A96]" />
      </div>

      <button
        type="button"
        onClick={() => setShowModal(true)}
        className="mt-3 h-[35px] w-full rounded-lg border border-[#E6E3DE] bg-white text-[13px] font-semibold text-[#18171D]"
      >
        Add unavailable days
      </button>

      {showModal && (
        <UnavailableDaysModal
          onClose={() => setShowModal(false)}
          onAdd={(data) => {
            console.log("Unavailable dates:", data);
            setShowModal(false);
          }}
        />
      )}
    </section>
  );
}