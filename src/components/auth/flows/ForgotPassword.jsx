import { useState } from 'react'
import backArrow from "../../../assets/icons/backarrow.svg";
export default function ForgotPassword({ email, onBack, onLogin }) {
  const [sent, setSent] = useState(false)

  return (
    <div className="w-full max-w-[560px] rounded-[24px] border border-[#E2E0E6] bg-white p-12 shadow-[0px_4px_12px_#00000014]">
        <button type="button" onClick={onBack}>
        <img src={backArrow} alt="Back" className="h-6 w-6" />
      </button>
      {!sent ? (
        <>
          <div className="mt-6 flex items-center justify-between rounded-lg bg-[#F7F7F8] p-3">
            <p className="text-sm text-gray-600">{email}</p>
          </div>

          <h2 className="mt-8 text-2xl font-semibold">Reset your password</h2>
          <p className="mt-2 text-sm text-gray-500">
            We'll send a reset link to the email above.
          </p>

          <button
            onClick={() => setSent(true)}
            className="mt-8 h-12 w-full rounded-lg bg-[#18171D] text-white"
          >
            Send Reset Link
          </button>
        </>
      ) : (
        <>
          <h2 className="mt-8 text-2xl font-semibold">Check your inbox</h2>
          <p className="mt-2 text-sm text-gray-500">
            We've sent a password reset link to {email}.
          </p>

          <button
            onClick={onLogin}
            className="mt-8 h-12 w-full rounded-lg bg-[#18171D] text-white"
          >
            Back to Log in
          </button>

          <button
            onClick={() => setSent(true)}
            className="mt-4 w-full text-sm font-medium"
          >
            Didn't get it? Resend link
          </button>
        </>
      )}
    </div>
  )
}
