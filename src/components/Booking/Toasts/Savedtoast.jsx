import { Check } from "lucide-react";

export default function SavedToast({
  message = "Availability saved · Your booked calls stay as they are",
  actionLabel = "",
  onAction,
}) {
  return (
    <div className="fixed bottom-5 left-1/2 z-[300] flex h-[41px] w-fit max-w-[95vw] -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-[12px] bg-[#2E9260] px-4 py-3 text-white shadow-lg">
      <Check size={16} strokeWidth={2} />

      <p className="text-[13px] font-medium leading-none">
        {message}
      </p>

      {actionLabel && (
        <button
          onClick={onAction}
          className="text-[13px] font-bold leading-none underline underline-offset-2"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}