import { useCallback, useEffect, useState } from 'react'
import { getRemaining, type Remaining } from './countdown'
import { MiamiDecor } from './MiamiDecor'
import './App.css'

function pad2(n: number): string {
  return n.toString().padStart(2, '0')
}

function App() {
  const [remaining, setRemaining] = useState<Remaining | null>(null)

  const refresh = useCallback(() => {
    setRemaining(getRemaining())
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  return (
    <div className="page">
      <MiamiDecor />
      <div className="page__glow" aria-hidden />
      <header className="header">
        <p className="header__eyebrow">Miami · Amazing Race</p>
        <h1 className="header__title">Race to the finish</h1>
        <p className="header__sub">
          Countdown to <strong>April 23, 2026</strong> · <strong>6:00 PM</strong> Eastern (Miami
          time)
        </p>
      </header>

      <main className="main">
        {remaining?.isPast ? (
          <div className="live-banner" role="status">
            <span className="live-banner__dot" aria-hidden />
            We&apos;re live — the clock has started
          </div>
        ) : (
          <div className="clock" aria-live="polite">
            <div className="clock__unit">
              <span className="clock__value">{remaining === null ? '—' : remaining.days}</span>
              <span className="clock__label">Days</span>
            </div>
            <span className="clock__sep" aria-hidden>
              :
            </span>
            <div className="clock__unit">
              <span className="clock__value">
                {remaining === null ? '—' : pad2(remaining.hours)}
              </span>
              <span className="clock__label">Hours</span>
            </div>
            <span className="clock__sep" aria-hidden>
              :
            </span>
            <div className="clock__unit">
              <span className="clock__value">
                {remaining === null ? '—' : pad2(remaining.minutes)}
              </span>
              <span className="clock__label">Minutes</span>
            </div>
            <span className="clock__sep" aria-hidden>
              :
            </span>
            <div className="clock__unit">
              <span className="clock__value">
                {remaining === null ? '—' : pad2(remaining.seconds)}
              </span>
              <span className="clock__label">Seconds</span>
            </div>
          </div>
        )}

        <p className="hint">Time updates only when you tap refresh — it does not tick by itself.</p>

        <button type="button" className="refresh-btn" onClick={refresh}>
          Refresh countdown
        </button>
      </main>

      <footer className="footer">
        <span>Ocean Drive after dark</span>
      </footer>
    </div>
  )
}

export default App
