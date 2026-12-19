import galleryIcon from "../../../../assets/icons/galleryicon.svg";

export default function ImagePicker({ picker, onChange }) {
  return (
    <>
      <input
        ref={picker}
        type="file"
        accept="image/png,image/jpeg"
        className="hidden"
        onChange={onChange}
      />
      <button
        type="button"
        onClick={() => picker.current?.click()}
        className="flex flex-col items-center justify-center gap-2 text-sm text-[var(--Text-Secondary)]"
      >
        <img src={galleryIcon} alt="" className="h-6 w-6" />
        Choose a photo
      </button>
    </>
  );
}