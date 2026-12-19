
import { useRef, useState } from 'react'
import backArrow from "../../../assets/icons/backarrow.svg";
import errorIcon from '../../../assets/icons/Error.svg'

export default function OtpVerification({ phone, onBack, onVerify }) {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [error, setError] = useState(false)
  const inputRefs = useRef([])

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return

    const updatedOtp = [...otp]
    updatedOtp[index] = value
    setOtp(updatedOtp)
    setError(false)

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()

    const digits = e.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, 6)

    if (!digits) return

    const updatedOtp = digits.split('')
    setOtp([...updatedOtp, ...Array(6 - updatedOtp.length).fill('')])
    setError(false)

    inputRefs.current[Math.min(digits.length, 5)]?.focus()
  }

  const handleVerify = () => {
    const enteredOtp = otp.join('')

    if (enteredOtp.length !== 6) return

    if (enteredOtp === '482916') {
      setError(false)
      onVerify()
    } else {
      setError(true)
    }
  }

  return (
    <div className="w-full max-w-[560px] rounded-[24px] border border-[#E2E0E6] bg-white p-12 shadow-[0px_4px_12px_#00000014]">

      <button type="button" onClick={onBack}>
        <img src={backArrow} alt="Back" className="h-6 w-6" />
      </button>

      <h2 className="mt-8 text-2xl font-semibold">
        Enter verification code
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        We sent a 6-digit code to +91 {phone}.
      </p>

      <div className="mt-8 flex justify-between gap-2">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(e.target.value, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={index === 0 ? handlePaste : undefined}
            className={`h-14 w-14 rounded-lg border bg-white text-center text-xl font-semibold outline-none ${
              error
                ? 'border-[1.5px] border-[#DB332E] text-[#DB332E]'
                : 'border-[#E2E0E6] text-[#18171D]'
            }`}
          />
        ))}
      </div>

      {error && (
        <div className="mt-2 flex items-center gap-2">
          <img src={errorIcon} alt="" className="h-4 w-4" />
          <p className="text-xs font-normal text-[#DB332E]">
            That code didn't match. Try again.
          </p>
        </div>
      )}

      <div className="mt-5 flex items-center justify-center gap-1">
        <p className="text-xs font-normal leading-4 text-[#353241]">
          Didn't get a code?
        </p>
        <p className="text-xs font-normal leading-4 text-[#353241]">
          Resend in 00:30
        </p>
      </div>

      <button
        type="button"
        disabled={otp.join('').length !== 6}
        onClick={handleVerify}
        className="mt-8 h-12 w-full rounded-lg bg-[#18171D] text-white disabled:cursor-not-allowed disabled:bg-[#E5E5E8] disabled:text-gray-500"
      >
        Verify
      </button>
    </div>
  )
}
