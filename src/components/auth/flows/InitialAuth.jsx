
import { useState } from 'react'
import profile from '../../../assets/Defaultprofile.png'
import google from '../../../assets/icons/Google.svg'
import apple from '../../../assets/icons/Apple.svg'
import mobile from '../../../assets/icons/Mobile.svg'
import emailIcon from '../../../assets/icons/Email.svg'
import errorIcon from '../../../assets/icons/Error.svg'
import { findUser } from '../../../data/sampUsers.js'

export default function InitialAuth({
  email, setEmail, onContinue, onPhone,
}) {
  const [mode, setMode] = useState('email')
  const [phone, setPhone] = useState('')
const [submitted, setSubmitted] = useState(false)
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  const cleanPhone = phone.replace(/[\s-]/g, '')
  const validPhone = /^[6-9]\d{9}$/.test(cleanPhone)
  const isValid = mode === 'email' ? validEmail : validPhone
  const hasValue = mode === 'email'
    ? email.trim().length > 0
    : phone.trim().length > 0

const showError = submitted && hasValue && !isValid
  const errorMessage = mode === 'email'
    ? 'Please enter a valid email address.'
    : 'Please enter a valid mobile number.'

 const handleContinue = () => {
  setSubmitted(true)

  if (!isValid) return

  if (mode === 'email') {
    const user = findUser(email.trim())
    onContinue(user?.type || 'new')
  } else {
    onPhone(cleanPhone)
  }
}

  const toggleMode = () => {
  setMode(mode === 'email' ? 'mobile' : 'email')
  setSubmitted(false)
}

  return (
    <div className="w-full max-w-[560px] rounded-[24px] border border-[#E2E0E6] bg-white p-12 shadow-[0px_4px_12px_#00000014]">
      <div className="flex flex-col items-center">
        <img
          src={profile}
          alt="Profile"
          className="h-[72px] w-[72px] rounded-full"
        />
        <h2 className="mt-6 text-xl text-[var(--Text-Primary)] font-semibold">
          Welcome to Creators.app
        </h2>
        <p className="mt-2 text-sm text-[var(--Text-Secondary)]">
          Please sign in or sign up below.
        </p>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <label className="text-sm font-semibold">
          {mode === 'email' ? 'Email' : 'Mobile Number'}
        </label>

        <button
          type="button"
          onClick={toggleMode}
          className="flex items-center gap-2 text-sm font-medium"
        >
          <img
            src={mode === 'email' ? mobile : emailIcon}
            className="h-4 w-4"
            alt=""
          />
          {mode === 'email' ? 'Use Mobile Number' : 'Use Email'}
        </button>
      </div>

      <input
        type={mode === 'email' ? 'email' : 'tel'}
        value={mode === 'email' ? email : phone}
        onChange={(e) => {
          if (mode === 'email') {
            setEmail(e.target.value)
          } else {
            setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
          }
          
        }}
        placeholder={
          mode === 'email' ? 'you@email.com' : '+91 00000 00000'
        }
        className={`mt-2 h-14  placeholder:text-[var(--Text-Placeholder)] w-full rounded-lg border px-4 outline-none ${
          showError
            ? 'border-[1.5px] border-[#DB332E]'
            : 'border-[#E2E0E6]'
        }`}
      />

      {showError && (
        <div className="mt-2 flex items-center gap-2">
          <img src={errorIcon} alt="" className="h-4 w-4" />
          <p className="text-xs text-[#DB332E]">
            {errorMessage}
          </p>
        </div>
      )}

      <button
        type="button"
        disabled={!hasValue}
        onClick={handleContinue}
        className="mt-5 h-12 w-full rounded-lg bg-[#18171D] text-white disabled:cursor-not-allowed disabled:bg-[#E5E5E8] disabled:text-gray-500"
      >
        {mode === 'email' ? 'Continue with Email' : 'Send Code'}
      </button>

      {mode === 'email' && (
        <>
          <button
            type="button"
            className="mt-6 flex h-12 w-full items-center justify-center gap-3 rounded-lg border border-[#E2E0E6] text-[var(--Text-Primary)] font-semibold"
          >
            <img src={google} className="h-5 w-5" alt="" />
            Continue with Google
          </button>

          <button
            type="button"
            className="mt-3 flex h-12 w-full items-center justify-center gap-3 rounded-lg border border-[#E2E0E6] text-[var(--Text-Primary)] font-semibold"
          >
            <img src={apple} className="h-5 w-5" alt="" />
            Continue with Apple
          </button>
        </>
      )}
    </div>
  )
}
