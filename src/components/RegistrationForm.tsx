import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { isValidName, isValidEmail, isValidWhatsapp } from '../lib/validation'
import { buildPayload, submitRegistration } from '../lib/webhook'
import { trackLead } from '../lib/pixel'

const EXPERIENCE = ['<1 year', '1-4 years', '5+ years'] as const
const STEPS = ['Your details', 'Your trading', 'Access fee']

type Errors = Partial<Record<'name' | 'email' | 'whatsapp' | 'consent' | 'experience' | 'strategy' | 'fee', string>>

const inputCls =
  'w-full min-h-12 rounded-lg border border-slate-300 bg-white px-3 text-base text-[#0F3A5F] placeholder:text-slate-400 focus:border-[#0F3A5F] focus:outline-none focus:ring-2 focus:ring-[#C8401F]'

function Choice({ label, checked, onSelect, name }: { label: string; checked: boolean; onSelect: () => void; name: string }) {
  return (
    <label
      className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-3 text-base transition-colors ${
        checked ? 'border-[#0F3A5F] bg-[#0F3A5F]/5 font-semibold' : 'border-slate-300 bg-white'
      }`}
    >
      <input type="radio" name={name} checked={checked} onChange={onSelect} className="h-5 w-5 accent-[#0F3A5F]" />
      {label}
    </label>
  )
}

export default function RegistrationForm() {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [consent, setConsent] = useState(false)
  const [consentTimestamp, setConsentTimestamp] = useState('')
  const [experience, setExperience] = useState('')
  const [strategy, setStrategy] = useState('')
  const [fee, setFee] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)

  function validate(s: number): Errors {
    const e: Errors = {}
    if (s === 0) {
      if (!isValidName(name)) e.name = 'Enter your full name'
      if (!isValidEmail(email)) e.email = 'Enter a valid email address'
      if (!isValidWhatsapp(whatsapp)) e.whatsapp = 'Enter a valid WhatsApp number'
      if (!consent) e.consent = 'Tick the box to continue'
    }
    if (s === 1) {
      if (!experience) e.experience = 'Choose one option'
      if (strategy.trim().length < 3) e.strategy = 'Tell us briefly what you do'
    }
    if (s === 2 && !fee) e.fee = 'Choose Yes or No'
    return e
  }

  async function handleSubmit(ev: FormEvent) {
    ev.preventDefault()
    if (submitting) return
    const e = validate(step)
    setErrors(e)
    if (Object.keys(e).length) return

    if (step < STEPS.length - 1) {
      setStep(step + 1)
      return
    }

    setSubmitting(true)
    const payload = {
      ...buildPayload(name, email, whatsapp, consentTimestamp),
      experience,
      festiveStrategy: strategy.trim(),
      readyToPayFee: fee,
    }
    await submitRegistration(payload)
    trackLead()
    window.location.href = import.meta.env.VITE_WHATSAPP_GROUP_URL ?? '/'
  }

  const err = (k: keyof Errors) => (errors[k] ? <p className="mt-1 text-sm text-red-700">{errors[k]}</p> : null)

  return (
    <div id="hero-form" className="w-full max-w-md scroll-mt-4 rounded-2xl bg-white p-4 text-[#0F3A5F] shadow-lg sm:p-7">
      <h2 className="text-xl font-extrabold sm:text-2xl">Register for the training</h2>
      <div className="mt-2">
        <div className="flex min-h-11 items-center justify-between gap-3">
          <p className="text-sm font-semibold text-slate-600" aria-live="polite">
            {STEPS[step]}
          </p>
          {step > 0 && (
            <button type="button" onClick={() => setStep(step - 1)} className="-mr-2 px-2 py-2 text-sm font-semibold underline">
              Back
            </button>
          )}
        </div>
        <div
          className="h-1.5 overflow-hidden rounded-full bg-slate-200"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-valuenow={step + 1}
        >
          <div className="h-full rounded-full bg-[#C8401F] transition-[width] duration-200" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3 sm:space-y-4">
        {step === 0 && (
          <>
            <div>
              <label htmlFor="name" className="block font-semibold">Full Name</label>
              <input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" className={`${inputCls} mt-1`} />
              {err('name')}
            </div>
            <div>
              <label htmlFor="email" className="block font-semibold">Email Address</label>
              <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={`${inputCls} mt-1`} />
              {err('email')}
            </div>
            <div>
              <label htmlFor="whatsapp" className="block font-semibold">WhatsApp Number</label>
              <input id="whatsapp" type="tel" autoComplete="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="0803 000 0000" className={`${inputCls} mt-1`} />
              <p className="mt-1 text-sm text-slate-500">Nigerian number, for example 0803 000 0000</p>
              {err('whatsapp')}
            </div>
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-snug text-slate-700">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked)
                  if (e.target.checked) setConsentTimestamp(new Date().toISOString())
                }}
                className="mt-0.5 h-5 w-5 shrink-0 accent-[#0F3A5F]"
              />
              <span>
                I agree that Evijet Academy can contact me about this training by email, phone or WhatsApp. I have read the{' '}
                <Link to="/privacy" target="_blank" rel="noopener noreferrer" className="font-semibold underline">Privacy Policy</Link> and the{' '}
                <Link to="/terms" target="_blank" rel="noopener noreferrer" className="font-semibold underline">Terms</Link>.
              </span>
            </label>
            {err('consent')}
          </>
        )}

        {step === 1 && (
          <>
            <fieldset className="space-y-2">
              <legend className="mb-1 font-semibold">How long have you been trading?</legend>
              {EXPERIENCE.map((o) => (
                <Choice key={o} name="experience" label={o} checked={experience === o} onSelect={() => setExperience(o)} />
              ))}
              {err('experience')}
            </fieldset>
            <div>
              <label htmlFor="strategy" className="block font-semibold">What strategy do you use to trade during the festive season?</label>
              <input id="strategy" value={strategy} onChange={(e) => setStrategy(e.target.value)} placeholder="e.g. Range trading on EUR/USD" className={`${inputCls} mt-1`} />
              {err('strategy')}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="rounded-lg border-l-4 border-[#C8401F] bg-[#C8401F]/5 p-4 text-sm leading-relaxed">
              This training is not free. The access fee is <strong>$50</strong>, payable when the training starts on <strong>Monday 14th December</strong>.
            </div>
            <fieldset className="space-y-2">
              <legend className="mb-1 font-semibold">Are you ready to pay the $50 access fee on 14th December?</legend>
              <Choice name="fee" label="Yes" checked={fee === 'Yes'} onSelect={() => setFee('Yes')} />
              <Choice name="fee" label="No" checked={fee === 'No'} onSelect={() => setFee('No')} />
              {err('fee')}
            </fieldset>
          </>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="flex min-h-12 w-full items-center justify-center rounded-lg bg-[#C8401F] px-6 text-base font-bold text-white hover:bg-[#a93418] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0F3A5F]/30 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Reserving your spot...' : step < STEPS.length - 1 ? 'Continue' : 'Reserve my spot'}
        </button>
      </form>
    </div>
  )
}
