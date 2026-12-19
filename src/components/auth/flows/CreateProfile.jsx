
import { useState } from "react";
import errorIcon from "../../../assets/icons/Error.svg";
import UploadPicture from "./UploadPicture";

export default function CreateProfile({ phone, onContinue }) {
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [username, setUsername] = useState("");
  const [photo, setPhoto] = useState("");
  const [userError, setUserError] = useState(false);
  const [photoError, setPhotoError] = useState(false);
  const takenUsernames = ["admin", "support", "creators", "taken"];

  const complete =
    first.trim() &&
    last.trim() &&
    username.trim() ;

  const submit = () => {
  const isTaken = takenUsernames.includes(username.trim().toLowerCase());

  setUserError(isTaken);

  if (isTaken) return;

  if (!photo) {
    setPhotoError(true);
    return;
  }

  setPhotoError(false);
  onContinue?.({ first, last, username, photo });
};

  return (
    <div className="w-full max-w-[440px] rounded-2xl border border-[var(--Border-Default)] bg-[var(--Surface-Raised)] px-10 py-12 shadow-[0px_4px_16px_#0000000F]">
      <h2 className="text-center text-[28px] font-bold leading-none text-[var(--Text-Primary)]">
        Complete your profile
      </h2>

      <p className="mt-3 text-center text-sm text-[var(--Text-Secondary)]">
        This is how fans will see you.
      </p>

      <div className="mt-7 flex justify-center">
<UploadPicture
  onSave={(image) => {
    setPhoto(image);
    setPhotoError(false);
  }}
/>

</div>


{photoError && (
  <p className="mt-2 flex items-center justify-center gap-1 text-xs text-[var(--Text-Error)]">
    <img src={errorIcon} alt="" className="h-4 w-4" />
    A profile photo is required
  </p>
)}

      <div className="mt-7 grid grid-cols-2 gap-3">
        {[
          ["First Name", first, setFirst],
          ["Last Name", last, setLast],
        ].map(([label, value, setter]) => (
          <label
            key={label}
            className="text-[13px] font-medium text-[var(--Text-Secondary)]"
          >
            {label}
            <input
              value={value}
              onChange={(e) => setter(e.target.value)}
              placeholder={label.replace(" Name", " name")}
              className="mt-1.5 h-14 w-full rounded-lg border border-[var(--Border-Default)] px-4 text-sm font-normal text-[var(--Text-Primary)] outline-none placeholder:text-[var(--Text-Tertiary)] focus:border-[var(--Text-Primary)]"
            />
          </label>
        ))}
      </div>

      <label className="mt-5 block text-[13px] font-medium text-[var(--Text-Secondary)]">
        Username
        <input
          value={username}
          onChange={(e) => {
            setUsername(e.target.value.replace(/\s/g, ""));
            setUserError(false);
          }}
          placeholder="Username"
          className={`mt-1.5 h-14 w-full rounded-lg border px-4 text-sm font-normal text-[var(--Text-Primary)] outline-none placeholder:text-[var(--Text-Tertiary)] ${
            userError
              ? "border-[var(--Error-Border)]"
              : "border-[var(--Border-Default)]"
          }`}
        />
      </label>

      {userError && (
        <p className="mt-1 flex items-center gap-1 text-xs text-[var(--Text-Error)]">
          <img src={errorIcon} alt="" className="h-4 w-4" />
          This username is already taken.
        </p>
      )}

      <p className="mt-3 text-center text-xs text-[var(--Text-Tertiary)]">
        creators.app/{username || "username"}
      </p>

      <button
        disabled={!complete}
        onClick={submit}
        className={`mt-7 h-12 w-full rounded-lg font-medium text-white ${
          complete
            ? "bg-[var(--Button-Profile)]"
            : "cursor-not-allowed bg-[var(--Button-Disabled)] text-[var(--Text-Tertiary)]"
        }`}
      >
        Continue
      </button>
    </div>
  );
}
