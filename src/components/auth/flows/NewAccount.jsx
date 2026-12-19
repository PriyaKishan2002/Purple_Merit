import { useState } from "react";
import { registerUser } from "../../../data/sampUsers.js";
import errorIcon from "../../../assets/icons/Error.svg";
import backArrow from "../../../assets/icons/BackArrow.svg";
import passwordVisibility from "../../../assets/icons/Password_visibility.svg";

export default function NewAccount({ email, onBack, onEditEmail, onCreate }) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showError, setShowError] = useState(false);

  const validPassword = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(
    password,
  );

  const handleCreate = () => {
    if (!validPassword) {
      setShowError(true);
      return;
    }

    registerUser(email, password);
    onCreate();
  };

  return (
    <div className="w-full max-w-[560px] rounded-[24px] border border-[#E2E0E6] bg-white p-12 shadow-[0px_4px_12px_#00000014]">
      <button type="button" onClick={onBack}>
        <img src={backArrow} alt="Back" className="h-6 w-6" />
      </button>

      <div className="mt-6 flex items-center justify-between rounded-lg bg-[#F1F0EC] p-3">
        <p className="text-sm text-[var(--Text-Primary)]">{email}</p>
        <button onClick={onEditEmail} className="font-inter text-sm font-semibold leading-[20px] tracking-normal text-[#18171D]">
          Edit
        </button>
      </div>

      <h2 className="mt-8 text-l text-[#353241] font-bold">Create a password</h2>
      <p className="mt-2 text-sm text-[#5F5F69]">
        You're creating a new Creators.app account.
      </p>

      <div
        className={`mt-6 flex h-14 items-center rounded-lg border px-4 ${
          showError ? "border-[#DB332E]" : "border-[#E2E0E6]"
        }`}
      >
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setShowError(false);
          }}
           onKeyDown={(e) => {
    if (e.key === "Enter") {
      handleCreate();
    }
  }}
          placeholder="Create a password"
          className="h-full flex-1 outline-none"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="flex items-center justify-center"
        >
          <img
            src={passwordVisibility}
            alt="Toggle password visibility"
            className="h-5 w-5"
          />
        </button>
      </div>

         {showError ? (
  <div className="mt-2 flex items-center gap-2">
    <img src={errorIcon} alt="" className="h-4 w-4" />
    <p className="text-xs text-[#DB332E]">
      Password must be 8+ characters and include a letter, a number, and a symbol.
    </p>
  </div>
) : (
  <p className="mt-2 text-xs text-gray-500">
    Use 8+ characters with a mix of letters, numbers & symbols.
  </p>
)}
      <button
        disabled={!validPassword}
        onClick={handleCreate}
        className="mt-6 h-12 w-full rounded-lg bg-[#18171D] text-white disabled:bg-[#E5E5E8] disabled:text-gray-500"
      >
        Create account
      </button>
    </div>
  );
}
