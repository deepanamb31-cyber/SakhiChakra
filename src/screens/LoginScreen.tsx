import { useEffect, useRef, useState } from 'react'
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  type ConfirmationResult,
} from 'firebase/auth'
import {
  ArrowLeft,
  ArrowRight,
  Loader2,
  Phone,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react'
import { LotusIcon } from '../components/LotusIcon'
import { auth } from '../lib/firebase'
import { formatIndianPhone } from '../lib/lifeStages'

const RESEND_SECONDS = 30

function sanitizePhoneInput(raw: string): string {
  let digits = raw.replace(/\D/g, '')
  if (digits.length > 10 && digits.startsWith('91')) {
    digits = digits.slice(2)
  }
  return digits.slice(0, 10)
}

function formatFirebaseError(err: unknown): string {
  if (err && typeof err === 'object' && 'code' in err) {
    const code = String((err as { code?: unknown }).code)
    switch (code) {
      case 'auth/invalid-phone-number':
        return 'Please enter a valid 10-digit Indian mobile number.'
      case 'auth/too-many-requests':
        return 'Too many attempts. Please wait a bit before trying again.'
      case 'auth/invalid-verification-code':
        return 'Invalid OTP code. Please check the 6-digit SMS and try again.'
      case 'auth/code-expired':
        return 'This OTP has expired. Please tap Resend OTP to get a new code.'
      case 'auth/captcha-check-failed':
        return 'Security verification failed. Please try again.'
      case 'auth/quota-exceeded':
        return 'SMS quota temporarily exceeded. Please try again later.'
      case 'auth/operation-not-allowed':
        return 'Phone sign-in is not enabled in your Firebase Authentication console.'
      default:
        break
    }
  }
  if (err instanceof Error && err.message) {
    return err.message
  }
  return 'Something went wrong. Please try again.'
}

interface LoginScreenProps {
  onAuthenticated?: () => void
}

export function LoginScreen({ onAuthenticated }: LoginScreenProps) {
  const [step, setStep] = useState<'phone' | 'otp'>('phone')
  const [phoneDigits, setPhoneDigits] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [resending, setResending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [resendTimer, setResendTimer] = useState(0)

  const otpInputRef = useRef<HTMLInputElement | null>(null)
  const recaptchaContainerRef = useRef<HTMLDivElement | null>(null)
  const recaptchaVerifierRef = useRef<RecaptchaVerifier | null>(null)
  const confirmationResultRef = useRef<ConfirmationResult | null>(null)
  const lastAutoSubmittedOtpRef = useRef<string | null>(null)

  const fullPhone = `+91${phoneDigits}`

  const clearRecaptcha = () => {
    if (recaptchaVerifierRef.current) {
      try {
        recaptchaVerifierRef.current.clear()
      } catch {
        // Ignore cleanup errors if DOM element was already detached
      }
      recaptchaVerifierRef.current = null
    }
    if (recaptchaContainerRef.current) {
      recaptchaContainerRef.current.innerHTML = ''
    }
  }

  const getOrCreateRecaptcha = (): RecaptchaVerifier => {
    // Recreate cleanly on each send/resend to avoid stale invisible tokens
    clearRecaptcha()
    if (!recaptchaContainerRef.current) {
      throw new Error('Verification container is not ready. Please try again.')
    }
    const verifier = new RecaptchaVerifier(auth, recaptchaContainerRef.current, {
      size: 'invisible',
      'expired-callback': () => {
        clearRecaptcha()
      },
    })
    recaptchaVerifierRef.current = verifier
    return verifier
  }

  useEffect(() => {
    return () => {
      clearRecaptcha()
    }
  }, [])

  useEffect(() => {
    if (resendTimer <= 0) return
    const timer = window.setInterval(() => {
      setResendTimer((prev) => (prev <= 1 ? 0 : prev - 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [resendTimer])

  useEffect(() => {
    if (step === 'otp') {
      window.setTimeout(() => otpInputRef.current?.focus(), 60)
    }
  }, [step])

  const sendOtpCode = async (isResend = false) => {
    if (phoneDigits.length !== 10) {
      setError('Please enter a valid 10-digit Indian mobile number.')
      return
    }

    setError(null)
    setInfo(null)
    if (isResend) {
      setResending(true)
    } else {
      setLoading(true)
    }

    try {
      const verifier = getOrCreateRecaptcha()
      const confirmation = await signInWithPhoneNumber(auth, fullPhone, verifier)
      confirmationResultRef.current = confirmation

      setStep('otp')
      setOtp('')
      lastAutoSubmittedOtpRef.current = null
      setResendTimer(RESEND_SECONDS)
      setInfo(
        isResend
          ? `A new 6-digit code was sent to ${formatIndianPhone(fullPhone)}.`
          : `We sent a 6-digit verification code to ${formatIndianPhone(fullPhone)}.`,
      )
    } catch (err) {
      clearRecaptcha()
      setError(formatFirebaseError(err))
    } finally {
      if (isResend) {
        setResending(false)
      } else {
        setLoading(false)
      }
    }
  }

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    void sendOtpCode(false)
  }

  const verifyOtpCode = async (code: string) => {
    const cleanCode = code.replace(/\D/g, '').slice(0, 6)
    if (cleanCode.length !== 6) {
      setError('Please enter the complete 6-digit OTP.')
      return
    }

    const confirmation = confirmationResultRef.current
    if (!confirmation) {
      setError('Please request a new OTP to verify your number.')
      return
    }

    setLoading(true)
    setError(null)
    setInfo(null)

    try {
      const credential = await confirmation.confirm(cleanCode)
      if (credential.user) {
        clearRecaptcha()
        onAuthenticated?.()
      }
    } catch (err) {
      setError(formatFirebaseError(err))
    } finally {
      setLoading(false)
    }
  }

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    void verifyOtpCode(otp)
  }

  const handleOtpChange = (raw: string) => {
    const clean = raw.replace(/\D/g, '').slice(0, 6)
    setOtp(clean)
    setError(null)

    if (clean.length < 6) {
      lastAutoSubmittedOtpRef.current = null
    } else if (
      clean.length === 6 &&
      !loading &&
      lastAutoSubmittedOtpRef.current !== clean
    ) {
      lastAutoSubmittedOtpRef.current = clean
      void verifyOtpCode(clean)
    }
  }

  const handleChangeNumber = () => {
    clearRecaptcha()
    confirmationResultRef.current = null
    setStep('phone')
    setOtp('')
    setError(null)
    setInfo(null)
    setResendTimer(0)
    lastAutoSubmittedOtpRef.current = null
  }

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-gradient-to-br from-[#FCE6F3] via-[#F7ECFD] to-[#E6D6FC] px-4 py-10">
      {/* Subtle decorative botanical backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-pink-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-purple-300/35 blur-3xl"
      />

      <main className="card-shadow relative z-10 w-full max-w-[430px] rounded-[28px] border border-white/80 bg-white/95 p-6 backdrop-blur-md sm:p-8">
        {/* Brand */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-2 flex h-16 w-20 items-center justify-center rounded-2xl bg-lavender-bg/90 shadow-xs">
            <LotusIcon className="h-12 w-16" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#3B0764]">
            Sakhi Chakra
          </h1>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-plum">
            Learn • Track • Care
          </p>
        </div>

        {/* Dedicated invisible reCAPTCHA mount point */}
        <div ref={recaptchaContainerRef} id="recaptcha-container" />

        {step === 'phone' ? (
          <form onSubmit={handlePhoneSubmit} className="mt-7 space-y-5">
            <div className="text-center">
              <h2 className="text-lg font-extrabold text-[#3B0764]">
                Sign in with your mobile
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-plum">
                Enter your 10-digit phone number and we&apos;ll send a quick
                6-digit OTP to keep your health data private.
              </p>
            </div>

            <div>
              <label
                htmlFor="phone-input"
                className="mb-1.5 block text-xs font-bold text-plum-dark"
              >
                Mobile Number
              </label>
              <div className="flex items-center overflow-hidden rounded-2xl border border-line-soft bg-lavender-bg/50 transition focus-within:border-plum-primary focus-within:bg-white focus-within:ring-2 focus-within:ring-plum-primary/20">
                <span className="flex h-12 shrink-0 items-center gap-1.5 border-r border-line-soft bg-lavender-bg px-3.5 text-sm font-bold text-[#3B0764]">
                  <Phone className="h-3.5 w-3.5 text-plum-primary" />
                  +91
                </span>
                <input
                  id="phone-input"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  autoFocus
                  required
                  maxLength={10}
                  value={phoneDigits}
                  onChange={(e) => {
                    setPhoneDigits(sanitizePhoneInput(e.target.value))
                    setError(null)
                  }}
                  placeholder="98765 43210"
                  className="h-12 w-full bg-transparent px-3.5 text-base font-semibold tracking-wider text-plum-dark placeholder:font-normal placeholder:tracking-normal placeholder:text-muted-plum/60 outline-none"
                />
              </div>
              <p className="mt-1.5 text-[11px] text-muted-plum">
                India (+91) numbers only · {phoneDigits.length}/10 digits
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || phoneDigits.length !== 10}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#8B2FB5] to-[#6D288C] text-sm font-bold text-white shadow-md shadow-purple-700/20 transition hover:from-[#7A26A1] hover:to-[#5C1F78] disabled:cursor-not-allowed disabled:opacity-55"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending OTP...
                </>
              ) : (
                <>
                  Send OTP
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleOtpSubmit} className="mt-7 space-y-5">
            <div className="text-center">
              <h2 className="text-lg font-extrabold text-[#3B0764]">
                Enter verification code
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-plum">
                Sent to{' '}
                <strong className="font-bold text-plum-dark">
                  {formatIndianPhone(fullPhone)}
                </strong>
              </p>
              <button
                type="button"
                onClick={handleChangeNumber}
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-plum-primary hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Change mobile number
              </button>
            </div>

            <div>
              <label
                htmlFor="otp-input"
                className="mb-2 block text-center text-xs font-bold text-plum-dark"
              >
                6-digit OTP
              </label>

              {/* Single native input layered over 6 digit boxes for reliable SMS auto-fill */}
              <div className="relative mx-auto max-w-[320px]">
                <input
                  ref={otpInputRef}
                  id="otp-input"
                  name="otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]*"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => handleOtpChange(e.target.value)}
                  aria-label="6-digit OTP verification code"
                  className="peer absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
                />
                <div
                  aria-hidden="true"
                  className="grid grid-cols-6 gap-2 sm:gap-2.5"
                >
                  {[0, 1, 2, 3, 4, 5].map((index) => {
                    const digit = otp[index] ?? ''
                    const isActive =
                      index === otp.length || (index === 5 && otp.length === 6)
                    return (
                      <div
                        key={index}
                        className={`flex h-13 items-center justify-center rounded-2xl border text-xl font-extrabold transition ${
                          digit
                            ? 'border-plum-primary bg-card-lavender/60 text-[#3B0764]'
                            : 'border-line-soft bg-lavender-bg/50 text-muted-plum'
                        } ${
                          isActive
                            ? 'peer-focus:border-plum-primary peer-focus:ring-2 peer-focus:ring-plum-primary/25'
                            : ''
                        }`}
                      >
                        {digit || <span className="text-muted-plum/30">•</span>}
                      </div>
                    )
                  })}
                </div>
              </div>
              <p className="mt-2 text-center text-[11px] text-muted-plum">
                Supports SMS auto-fill on mobile devices
              </p>
            </div>

            {info && !error && (
              <div className="rounded-2xl bg-card-lavender/70 px-3.5 py-2.5 text-center text-xs font-medium text-plum-dark">
                {info}
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-center text-xs font-medium text-rose-700"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#8B2FB5] to-[#6D288C] text-sm font-bold text-white shadow-md shadow-purple-700/20 transition hover:from-[#7A26A1] hover:to-[#5C1F78] disabled:cursor-not-allowed disabled:opacity-55"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  Verify &amp; Continue
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>

            <div className="text-center">
              {resendTimer > 0 ? (
                <p className="text-xs font-medium text-muted-plum">
                  Resend OTP in{' '}
                  <span className="font-bold text-plum-dark">
                    0:{String(resendTimer).padStart(2, '0')}
                  </span>
                </p>
              ) : (
                <button
                  type="button"
                  disabled={resending || loading}
                  onClick={() => void sendOtpCode(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-plum-primary hover:underline disabled:opacity-50"
                >
                  {resending ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <RefreshCw className="h-3.5 w-3.5" />
                  )}
                  Resend OTP
                </button>
              )}
            </div>
          </form>
        )}

        <div className="mt-6 flex items-center justify-center gap-1.5 border-t border-line-soft pt-4 text-[11px] font-medium text-muted-plum">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
          Secured by Firebase Phone Auth · Data stored in Supabase
        </div>

        <p className="mt-2.5 text-center text-[10px] leading-relaxed text-muted-plum/80">
          Protected by reCAPTCHA —{' '}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-plum-primary"
          >
            Privacy
          </a>{' '}
          &amp;{' '}
          <a
            href="https://policies.google.com/terms"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-plum-primary"
          >
            Terms
          </a>
        </p>
      </main>
    </div>
  )
}
