import galleryIcon from "../../../../assets/icons/galleryicon.svg";

export default function CropPhoto({
  preview,
  zoom,
  offset,
  renderedWidth,
  renderedHeight,
  imageSize,
  onImageLoad,
  onZoom,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onSave,
  onCancel,
}) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/40 p-4">
      <div className="w-full max-w-[440px] rounded-[20px] bg-white p-8 shadow-[0px_12px_40px_#00000040]">
        <h2 className="text-center text-[22px] font-bold text-[var(--Text-Primary)]">
          Crop your photo
        </h2>

        <p className="mt-3 text-center text-[13px] text-[var(--Text-Secondary)]">
          For best results, use a PNG or JPG image at least 300 × 300px.
        </p>

        <div
          className="relative mx-auto mt-5 aspect-square w-full max-w-[376px] touch-none overflow-hidden rounded-xl bg-[#D9D9D9]"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <img
            src={preview}
            alt="Adjust your profile photo"
            onLoad={onImageLoad}
            className="pointer-events-none absolute left-1/2 top-1/2 max-w-none select-none"
            draggable="false"
            style={{
              width: renderedWidth || "100%",
              height: renderedHeight || "100%",
              transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
            }}
          />

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[280px] w-[280px] max-h-[75%] max-w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_2000px_#0000004D]" />
        </div>

        <div className="mx-auto mt-5 flex h-5 w-full max-w-[376px] items-center gap-3">
          <img src={galleryIcon} alt="Zoom out" className="h-4 w-4" />

          <input
            type="range"
            min="1"
            max="3"
            step="0.01"
            value={zoom}
            onChange={onZoom}
            className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-[var(--Border-Default)] accent-[#D9D9D9]"
            style={{
              background: "var(--Border-Default, #E2E0E6)",
            }}
          />

          <img src={galleryIcon} alt="Zoom in" className="h-4 w-4" />
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="h-12 flex-1 font-medium text-[var(--Text-Secondary)]"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onSave}
            disabled={!imageSize}
            className="h-12 flex-1 rounded-lg bg-[var(--Button-Primary)] font-medium text-white disabled:opacity-50"
          >
            Save Photo
          </button>
        </div>
      </div>
    </div>
  );
}
