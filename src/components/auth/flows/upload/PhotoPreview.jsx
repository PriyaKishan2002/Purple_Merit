
import errorIcon from "../../../../assets/icons/Error.svg";

export default function PhotoPreview({
  photo,
  picker,
  large,
  fileError,
}) {
  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={() => picker.current?.click()}
        className="relative flex h-[90px] w-[90px] items-center justify-center rounded-full bg-[#D9D9D9]"
      >
        {photo ? (
          <img
            src={photo}
            alt="Profile"
            className="h-full w-full rounded-full object-cover"
          />
        ) : (
          <>
            <svg
              viewBox="0 0 36 40"
              className="h-10 w-9"
              fill="none"
              stroke="#808080"
              strokeWidth="3.75"
            >
              <circle cx="18" cy="10" r="7" />
              <path d="M4 37V31C4 22 10 19 18 19S32 22 32 31V37" />
            </svg>

            <span className="absolute -bottom-0.5 -right-0.5 flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[var(--Text-Primary)] text-xl leading-none text-white">
              +
            </span>
          </>
        )}
      </button>

      {photo && (
        <button
          type="button"
          onClick={() => picker.current?.click()}
          className="mt-3 text-[13px] font-medium leading-[13px] text-[var(--Text-Secondary)] underline decoration-[var(--Text-Secondary)] decoration-1 underline-offset-[2px]"
        >
          Replace Photo
        </button>
      )}

      {large && (
        <p className="mt-2 flex items-center gap-1 text-center text-xs text-[var(--Text-Error)]">
          <img src={errorIcon} alt="" className="h-4 w-4" />
          This file is too large. Please use a PNG or JPG under 5MB.
        </p>
      )}

      {fileError && (
        <p className="mt-2 text-xs text-[var(--Text-Error)]">
          Please select a valid PNG or JPG image.
        </p>
      )}
    </div>
  );
}
