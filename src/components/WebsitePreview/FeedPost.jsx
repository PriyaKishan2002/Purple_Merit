import GalleryIcon from "../../assets/icons/galleryicon.svg";
import Pin from "../../assets/icons/Pin.svg";

function ImagePlaceholder({ className = "" }) {
  return (
    <div
      className={`flex items-center justify-center bg-[#D0CECB] ${className}`}
    >
      <img src={GalleryIcon} alt="" className="h-5 w-5" />
    </div>
  );
}

export default function FeedPost({
  time,
  pinned = false,
  title,
  description,
  layout,
}) {
  return (
    <article className="min-w-0">
      <div className="mb-2 flex items-center gap-1 text-[8px] text-[#6C6C77]">
        {pinned && (
          <span className="flex items-center gap-1 font-semibold">
            <img src={Pin} alt="" className="h-3 w-3" />
            Pinned
          </span>
        )}
        <span>{time}</span>
      </div>

      {layout === "collage" && (
        <div className="grid h-[187px] grid-cols-[1.4fr_1fr] gap-1 overflow-hidden rounded-lg">
          <ImagePlaceholder />
          <div className="grid grid-cols-2 grid-rows-2 gap-1">
            <ImagePlaceholder />
            <ImagePlaceholder />
            <ImagePlaceholder />
            <div className="relative flex items-center justify-center bg-[#00000099]">
              <img src={GalleryIcon} alt="" className="h-5 w-5 opacity-40" />
              <span className="absolute z-10 text-[10px] font-semibold text-white">
                +3
              </span>
            </div>
          </div>
        </div>
      )}

      {layout === "side" && (
        <div className="grid h-[187px] grid-cols-[1.4fr_1fr] gap-1 overflow-hidden rounded-lg">
          <ImagePlaceholder />
          <div className="grid grid-rows-2 gap-1">
            <ImagePlaceholder />
            <ImagePlaceholder />
          </div>
        </div>
      )}

      {layout === "single" && (
        <ImagePlaceholder className="h-[187px] rounded-lg" />
      )}

      {title && (
        <p className="mt-2 text-[9px] font-medium leading-tight text-[#353241]">
          {title}
        </p>
      )}

      {description && (
        <p className="text-[9px] font-medium leading-[1.5] text-[#353241]">
          {description}
          <span className="font-semibold text-[#18171D]"> see more</span>
        </p>
      )}
    </article>
  );
}
