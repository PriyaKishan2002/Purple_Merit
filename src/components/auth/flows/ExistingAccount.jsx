import { useState } from "react";
import backArrow from "../../../assets/icons/backarrow.svg";
import passwordVisibility from "../../../assets/icons/Password_visibility.svg";
import errorIcon from '../../../assets/icons/Error.svg'

export default function ExistingAccount({
  email,
  onBack,
  onEditEmail,
  onForgotPassword,
  onLogin,
}) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!password.trim()) return;

    // Frontend-only demo validation
    if (password === "Test@1234") {
      setError("");
      onLogin();
    } else {
      setError("Incorrect password. Try again or reset it.");
    }
  };

  return (
    <div className="w-full max-w-[560px] rounded-[24px] border border-[#E2E0E6] bg-white p-12 shadow-[0px_4px_12px_#00000014]">
      <button type="button" onClick={onBack}>
        <img src={backArrow} alt="Back" className="h-6 w-6" />
      </button>
      <div className="mt-6 flex items-center justify-between rounded-lg bg-[var(--Surface-Base)]  p-3">
        <p className="text-sm text-[var(--Text-Primary)]">{email}</p>
        <button onClick={onEditEmail} className="font-inter text-sm font-semibold leading-[20px] tracking-normal text-[#18171D]">
          Edit
        </button>
      </div>

      <h2 className="mt-8 text-lg font-semibold text-[var(--Text-Primary)]">Enter your password</h2>
      <p className="mt-2 text-sm text-[var(--Text-Secondary)]">
        Welcome back! Enter your password to continue.
      </p>

      <div
        className={`mt-6 flex h-14 items-center bg-[var(--Surface-Raised)]  rounded-lg border px-4 ${
          error ? "border-[#DB332E]" : "border-[#E2E0E6]"
        }`}
      >
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
          placeholder="Enter your password"
          className="h-full flex-1 outline-none text-[var(--Text-Tertiary)]"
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

{error && (
  <div className="mt-2 flex items-center gap-2">
    <img src={errorIcon} alt="" className="h-4 w-4" />
    <p className="text-xs text-[#DB332E]">{error}</p>
  </div>
)}
      <div className="mt-3 flex justify-end">
        <button onClick={onForgotPassword} className="font-inter text-sm font-semibold leading-[20px] tracking-normal text-[#18171D]">
          Forgot password?
        </button>
      </div>

      <button
        disabled={!password.trim()}
        onClick={handleLogin}
        className="mt-6 h-12 w-full rounded-lg bg-[#18171D] text-[var(--Text-Placeholder)] text-white disabled:bg-[#E5E5E8] disabled:text-gray-500"
      >
        Log in
      </button>
    </div>
  );
}
