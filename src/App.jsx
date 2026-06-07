import { signal } from '@preact/signals-react'
import { useSignals } from '@preact/signals-react/runtime'
import { useEffect } from 'react'
import './index.css'

// שמור את התמונות בתיקייה: public/slides/slide1.png ... slide5.png
const SLIDES = [
  { src: '/slides/slide1.png', alt: 'דף נחיתה לאפליקציית ניהול עסק על מובייל' },
  { src: '/slides/home.png', alt: 'דף נחיתה לשירותי דיגיטל על מסך מחשב' },
  { src: '/slides/screen.png', alt: 'דף נחיתה לשירותי דיגיטל — תצוגה ישירה' },
  { src: '/slides/mobile.png', alt: 'דף נחיתה לחיות מחמד ושרברב על מובייל וטאבלט' },
  // { src: '/slides/slide5.png', alt: 'גלריית דפי נחיתה לסוגי עסקים שונים' },
]

const currentSlide = signal(0)

// ─── Signals ───
const formData   = signal({ name: '', phone: '', business: '', message: '' })
const formErrors = signal({})
const formStatus = signal('idle')

const updateField = (field, value) => {
  formData.value = { ...formData.value, [field]: value }
  if (formErrors.value[field]) formErrors.value = { ...formErrors.value, [field]: '' }
}

const validate = () => {
  const d = formData.value
  const e = {}
  if (!d.name.trim())    e.name    = 'שדה חובה'
  if (!d.phone.trim())   e.phone   = 'שדה חובה'
  else if (!/^0\d{8,9}$/.test(d.phone.replace(/[-\s]/g, ''))) e.phone = 'מספר לא תקין'
  if (!d.message.trim()) e.message = 'שדה חובה'
  return e
}

const LANDING_PAGE_ID = 'landing-main'
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api'

const handleSubmit = async (e) => {
  e.preventDefault()
  const errs = validate()
  if (Object.keys(errs).length) { formErrors.value = errs; return }
  formStatus.value = 'loading'
  try {
    const res = await fetch(`${API_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        landingPageId: LANDING_PAGE_ID,
        name:          formData.value.name,
        phone:         formData.value.phone,
        business:      formData.value.business || undefined,
        message:       formData.value.message,
      }),
    })
    if (!res.ok) {
      const body = await res.json().catch(() => ({}))
      const msg  = body?.message ?? 'שגיאה בשליחת הטופס'
      formErrors.value = { _form: Array.isArray(msg) ? msg.join(', ') : msg }
      formStatus.value = 'idle'
      return
    }
    formStatus.value = 'success'
  } catch {
    formErrors.value = { _form: 'לא ניתן להתחבר לשרת. נסה שוב.' }
    formStatus.value = 'idle'
  }
}

// ─── Data ───
const features = [
  { icon: '🎨', label: 'עיצוב מותאם למותג שלך' },
  { icon: '📱', label: 'מותאם למובייל ולמחשב' },
  { icon: '💬', label: 'חיבור לוואטסאפ ורשתות' },
  { icon: '📋', label: 'טופס יצירת קשר חכם' },
  { icon: '💰', label: 'מחיר הוגן לעסקים קטנים' },
  { icon: '🤝', label: 'ליווי אישי לאורך כל הדרך' },
]

// ─── Slider Component ───
function Slider() {
  useSignals()

  useEffect(() => {
    const id = setInterval(() => {
      currentSlide.value = (currentSlide.value + 1) % SLIDES.length
    }, 3800)
    return () => clearInterval(id)
  }, [])

  const go = (i) => {
    currentSlide.value = (i + SLIDES.length) % SLIDES.length
  }

  return (
    <div className="slider" role="region" aria-label="תיק עבודות — דוגמאות לדפי נחיתה">
      {SLIDES.map((s, i) => (
        <div key={i} className={`slide${currentSlide.value === i ? ' active' : ''}`}>
          <img
            src={s.src}
            alt={s.alt}
            loading={i === 0 ? 'eager' : 'lazy'}
            onError={e => { e.currentTarget.closest('.slide').style.display = 'none' }}
          />
        </div>
      ))}

      <button className="slider-arrow prev" onClick={() => go(currentSlide.value - 1)} aria-label="הקודם">‹</button>
      <button className="slider-arrow next" onClick={() => go(currentSlide.value + 1)} aria-label="הבא">›</button>

      <div className="slider-dots" role="tablist">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`dot${currentSlide.value === i ? ' active' : ''}`}
            onClick={() => go(i)}
            aria-label={`שקופית ${i + 1}`}
            aria-selected={currentSlide.value === i}
            role="tab"
          />
        ))}
      </div>
    </div>
  )
}

// ─── Form Component ───
function ContactForm() {
  useSignals()
  const data   = formData.value
  const errors = formErrors.value
  const status = formStatus.value

  if (status === 'success') {
    return (
      <div className="form-success">
        <div className="form-success-icon">🎉</div>
        <h3>קיבלתי! אחזור אליך תוך שעה</h3>
        <p>אם דחוף — שלח וואטסאפ ישירות.</p>
      </div>
    )
  }

  return (
    <div className="form-body">
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="name">שם *</label>
            <input
              id="name"
              className={`form-input${errors.name ? ' error' : ''}`}
              type="text"
              placeholder="ישראל ישראלי"
              value={data.name}
              onChange={e => updateField('name', e.target.value)}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="phone">טלפון *</label>
            <input
              id="phone"
              className={`form-input${errors.phone ? ' error' : ''}`}
              type="tel"
              placeholder="050-0000000"
              value={data.phone}
              onChange={e => updateField('phone', e.target.value)}
            />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="business">סוג העסק</label>
          <input
            id="business"
            className="form-input"
            type="text"
            placeholder="מספרה, שיפוצים, קייטרינג..."
            value={data.business}
            onChange={e => updateField('business', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="message">מה תרצה להגיד? *</label>
          <textarea
            id="message"
            className={`form-textarea${errors.message ? ' error' : ''}`}
            placeholder="ספר לי קצת על העסק ומה אתה מחפש..."
            value={data.message}
            onChange={e => updateField('message', e.target.value)}
          />
          {errors.message && <span className="field-error">{errors.message}</span>}
        </div>

        {errors._form && <p className="form-error-global">{errors._form}</p>}

        <button className="btn-submit" type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'שולח...' : 'שלח פנייה ⚡'}
        </button>
      </form>
    </div>
  )
}

// ─── App ───
export default function App() {
  useSignals()

  return (
    <>
      <div className="bg-layer"    aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />

      <div className="page">

        {/* ══ LEFT PANEL ══ */}
        <main className="left-panel" aria-label="מידע על השירות">

          {/* TOP: logo + badge */}
          <div className="panel-top">
            <div className="logo" role="banner">⚡ יזיק | דפי נחיתה</div>
            <div className="badge" aria-label="תיאור השירות">
              <span className="badge-dot" aria-hidden="true" />
              עיצוב מקצועי · שירות אישי · מחיר הוגן
            </div>
          </div>

          {/* MID: headline + subtitle + mockup image + features */}
          <div className="panel-mid">
            <h1 className="main-title">
              <span className="t-white">עסק קטן ראוי</span>
              <span className="t-grad">לנוכחות גדולה באינטרנט</span>
            </h1>

            <p className="main-subtitle">
              אני בונה דפי נחיתה מעוצבים ומותאמים אישית שמביאים יותר פניות ולקוחות —
              בלי להשקיע אלפי שקלים ובלי כאבי ראש.
            </p>

            <ul className="features-list" aria-label="מה כולל השירות">
              {features.map((f, i) => (
                <li className="feat-item" key={i}>
                  <span className="feat-icon" aria-hidden="true">{f.icon}</span>
                  {f.label}
                </li>
              ))}
            </ul>
          </div>

          {/* SLIDER: portfolio examples */}
          <Slider />

          {/* BOTTOM: WA + trust pills */}
          <div className="panel-bottom">
            <a
              className="wa-btn"
              href="https://wa.me/972500000000?text=היי, ראיתי את הדף ורוצה לשמוע עוד"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="שלח הודעת וואטסאפ לקבלת פרטים"
            >
              💬 שלח וואטסאפ עכשיו
            </a>
            <div className="trust-pills" aria-label="הבטחות השירות">
              <div className="trust-pill"><span aria-hidden="true">⚡</span> תשובה תוך שעה</div>
              <div className="trust-pill"><span aria-hidden="true">🎯</span> ייעוץ ראשוני חינם</div>
              <div className="trust-pill"><span aria-hidden="true">🔒</span> פרטיות מלאה</div>
            </div>
          </div>

        </main>

        {/* DIVIDER */}
        <div className="panel-divider" aria-hidden="true" />

        {/* ══ RIGHT PANEL ══ */}
        <aside className="right-panel" aria-label="טופס יצירת קשר">

          <div className="form-head">
            <div className="form-head-title">השאר פרטים ונדבר 👋</div>
            <div className="form-head-sub">אחזור אליך תוך שעה · ייעוץ ראשוני ללא עלות</div>
          </div>

          <ContactForm />

          <div className="panel-footer">
            🔒 הפרטים שלך שמורים ולא יועברו לאף גורם
          </div>

        </aside>

      </div>
    </>
  )
}
