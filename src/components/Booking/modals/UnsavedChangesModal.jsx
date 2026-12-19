
export default function UnsavedChangesModal({
  onSaveAndLeave,
  onKeepEditing,
  mode = "leave",
}) {
  const isPricing = mode === "pricing";
  const isNavigation = mode === "navigation" || isPricing;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40">
      <div className="w-[440px] rounded-[16px] border border-[#E6E3DE] bg-white p-6 font-['Geist'] shadow-[0px_12px_40px_#00000024]">
        <h2 className="text-[18px] font-semibold text-[#18171D]">
          Save changes to availability?
        </h2>

        <p className="mt-3 text-[13px] leading-5 text-[#5F5F69]">
          {isPricing
            ? "You changed your weekly hours. Save them before switching to Pricing, or they’ll be lost."
            : isNavigation
              ? "You changed your weekly hours. Save them before you switch pages, or they’ll be lost."
              : "You changed your weekly hours. If you leave now, these changes won’t be saved."}
        </p>

        <div className="mt-6 flex h-[42px] w-full gap-[8px]">
          <button
            onClick={onKeepEditing}
            className="h-[42px] w-1/2 rounded-[10px] border border-[#E6E3DE] bg-white px-[18px] py-[11px] text-[13px] font-semibold text-[#353241]"
          >
            {isPricing ? "Stay on Availability" : isNavigation ? "Stay here" : "Keep editing"}
          </button>

          <button
            onClick={onSaveAndLeave}
            className="h-[42px] w-1/2 rounded-[10px] border border-[#18171D] bg-[#18171D] px-[18px] py-[11px] text-[13px] font-semibold text-white"
          >
            {isPricing ? "Save availability" : isNavigation ? "Save changes" : "Save and leave"}
          </button>
        </div>
      </div>
    </div>
  );
}
