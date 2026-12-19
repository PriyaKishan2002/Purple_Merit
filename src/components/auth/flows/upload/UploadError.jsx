import errorIcon from "../../../../assets/icons/Error.svg";

export default function UploadError({ message }) {
  return (
    <p className="mt-3 flex items-center justify-center gap-1 text-xs text-[var(--Text-Error)]">
      <img src={errorIcon} alt="" className="h-4 w-4" />
      {message}
    </p>
  );
}