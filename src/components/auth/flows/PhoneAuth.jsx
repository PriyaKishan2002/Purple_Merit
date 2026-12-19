import { useState } from 'react'

export default function PhoneAuth({ phone, setPhone, onBack, onContinue }) {
  const validPhone = /^[6-9]\d{9}$/.test(phone)

  return (
    <div className="w-full max-w-[560px] rounded-[24px] border border-[#E2E0E6] bg-white p-12 shadow-[0px_4px_12px_#00000014]">
      <button type="button" onClick={onBack}>Back</button>

      <h2 className="mt-8 text-2xl font-semibold">Enter your mobile number</h2>
      <p className="mt-2 text-sm text-gray-500">
        We'll send you a verification code.
      </p>

      <input
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
        placeholder="Enter 10-digit mobile number"
        className="mt-6 h-14 w-full rounded-lg border border-[#E2E0E6] px-4 outline-none"
      />

      <button
        type="button"
        disabled={!validPhone}
        onClick={onContinue}
        className="mt-6 h-12 w-full rounded-lg bg-[#18171D] text-white disabled:bg-[#E5E5E8] disabled:text-gray-500"
      >
        Send Code
      </button>
    </div>
  )
}