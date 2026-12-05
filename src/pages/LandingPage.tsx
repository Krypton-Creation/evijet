import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Wallet, MonitorPlay } from 'lucide-react'
import RegistrationForm from '../components/RegistrationForm'

// Monday 14 December 2026, 00:00 West Africa Time
const START = new Date('2026-12-14T00:00:00+01:00').getTime()

const serif = { fontFamily: 'Georgia, "Times New Roman", serif' }

const WHO = [
  'You already trade and have a strategy you are ready to sharpen.',
  'You want to read the festive market with top traders, live.',
  'You want AI guides and an AI trading assistant working beside you.',
]

const NOT_FOR = ['Beginner theory', 'Recorded lectures with no live trading', 'Noise']

const INCLUDED = [
  '5 days of live online trading and training, starting Monday 14th December',
  'Live sessions with top traders',
  'AI guides',
  'An AI trading assistant',
]

function Countdown() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const diff = Math.max(0, START - now)
  const parts = [
    ['Days', Math.floor(diff / 86400000)],
    ['Hours', Math.floor((diff / 3600000) % 24)],
    ['Minutes', Math.floor((diff / 60000) % 60)],
    ['Seconds', Math.floor((diff / 1000) % 60)],
  ] as const
  return (
    <div className="mt-6 flex gap-3" role="timer" aria-label="Time until the training starts">
      {parts.map(([label, value]) => (
        <div key={label} className="min-w-16 rounded-lg border border-[#0F3A5F]/20 bg-white px-3 py-2 text-center">
          <div className="text-2xl font-bold tabular-nums text-[#0F3A5F]" style={serif}>
            {String(value).padStart(2, '0')}
          </div>
          <div className="text-xs text-slate-600">{label}</div>
        </div>
      ))}
    </div>
  )
}

export default function LandingPage() {
  return (
    <main className="bg-[#F8F3EA] text-[#0F3A5F]">
      {/* Hero */}
      <section id="register" aria-labelledby="hero-heading">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-8 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-start lg:gap-12 lg:pt-16 lg:pb-16">
          <div>
            <p className="text-base font-semibold text-[#C8401F]">Evijet Academy</p>
            <h1 id="hero-heading" className="mt-2 text-5xl leading-[1.05] font-bold sm:text-6xl lg:text-7xl" style={serif}>
              Trade the Festive Market <span className="text-[#C8401F]">Smarter</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-700">
              A 5-day exclusive online live trading and training for serious traders. Top traders, AI guides and an AI trading assistant.
              No beginner theory. No noise.
            </p>

            <dl className="mt-6 grid max-w-xl gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-lg border border-[#0F3A5F]/20 bg-white p-4">
                <Calendar className="shrink-0 text-[#0F3A5F]" size={22} aria-hidden />
                <div>
                  <dt className="text-sm text-slate-600">Starts</dt>
                  <dd className="font-bold">Monday 14th December</dd>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border-2 border-[#C8401F] bg-white p-4">
                <Wallet className="shrink-0 text-[#C8401F]" size={22} aria-hidden />
                <div>
                  <dt className="text-sm text-slate-600">Access fee</dt>
                  <dd className="font-bold">$50, not free</dd>
                </div>
              </div>
            </dl>

            <Countdown />
            <p className="mt-4 text-sm font-semibold text-[#C8401F]">Spots are limited.</p>
          </div>

          <RegistrationForm />
        </div>
      </section>

      {/* Who it's for */}
      <section id="who-its-for" className="mx-auto max-w-5xl px-4 py-12 sm:py-16" aria-labelledby="who-heading">
        <h2 id="who-heading" className="text-3xl font-bold sm:text-4xl" style={serif}>Who it's for</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">
          This is a closed-door training for traders who already know the basics and want a sharper edge going into the festive period.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <ul className="space-y-3 border-l-4 border-[#0F3A5F] pl-4">
            {WHO.map((line) => (
              <li key={line} className="text-lg leading-snug">{line}</li>
            ))}
          </ul>
          <div className="rounded-xl border border-[#0F3A5F]/20 bg-white p-5">
            <h3 className="font-bold">What you will not get</h3>
            <ul className="mt-2 space-y-1 text-slate-700">
              {NOT_FOR.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Fee and what's included */}
      <section id="fee" className="bg-[#0F3A5F] text-white" aria-labelledby="fee-heading">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 sm:py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <h2 id="fee-heading" className="text-3xl font-bold sm:text-4xl" style={serif}>The access fee is $50</h2>
            <p className="mt-3 text-lg leading-relaxed text-slate-200">
              This training is not free. You pay the $50 access fee when the training starts on Monday 14th December. Spots are limited, so
              register now to be considered.
            </p>
            <a
              href="#register"
              className="mt-6 inline-flex min-h-12 items-center rounded-lg bg-[#C8401F] px-6 font-bold text-white hover:bg-[#a93418] focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
            >
              Register today
            </a>
          </div>
          <div>
            <h3 className="flex items-center gap-2 font-bold">
              <MonitorPlay size={20} aria-hidden /> What is included
            </h3>
            <ul className="mt-3 space-y-3">
              {INCLUDED.map((line) => (
                <li key={line} className="border-l-4 border-[#C8401F] pl-4 text-lg leading-snug">{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer className="bg-[#0A2740] text-slate-300">
        <div className="mx-auto max-w-5xl px-4 py-8 text-sm leading-relaxed">
          <p className="font-semibold text-white">Evijet Academy</p>
          <p className="mt-2">
            Trading forex and other leveraged products carries a high level of risk and may not be suitable for everyone. Past results do not
            guarantee future performance.
          </p>
          <p className="mt-2">Facebook @evijetacademy · Instagram drealrekeaj · TikTok Evijet Forex Academy · YouTube EVIJET ACADEMY · X drealrekeaj</p>
          <p className="mt-4 flex gap-5">
            <Link className="underline underline-offset-2 hover:text-white" to="/privacy">Privacy Policy</Link>
            <Link className="underline underline-offset-2 hover:text-white" to="/terms">Terms of Use</Link>
          </p>
        </div>
      </footer>
    </main>
  )
}
