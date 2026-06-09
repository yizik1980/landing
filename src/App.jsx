import { signal } from '@preact/signals-react'
import { useSignals } from '@preact/signals-react/runtime'
import { useEffect } from 'react'
import './index.css'

// ─── Slider signal ───
const currentSlide = signal(0)

const SLIDES = [
  { src: '/slides/slide1.png',  alt: 'דף נחיתה לאפליקציית ניהול עסק על מובייל' },
  { src: '/slides/home.png',    alt: 'דף נחיתה לשירותי דיגיטל על מסך מחשב' },
  { src: '/slides/screen.png',  alt: 'דף נחיתה לשירותי דיגיטל — תצוגה ישירה' },
  { src: '/slides/mobile.png',  alt: 'דף נחיתה לחיות מחמד ושרברב על מובייל וטאבלט' },
]

// ─── Portfolio ───
const PROJECTS = [
  { key: 'fnx',            url: 'https://my.fnx.co.il/',                       color: '#00f5ff', icon: '🏦', label: 'FNX'              },
  { key: 'citybiz',        url: 'https://citybiz.co.il/',                       color: '#7c3aed', icon: '🏙️', label: 'CityBiz'          },
  { key: 'memoryGame',     url: 'http://memory-game-front-wpzp.onrender.com/',  color: '#f59e0b', icon: '🎮', label: 'משחק זיכרון'      },
  { key: 'labyrinth',      url: 'https://labiranith.onrender.com/',              color: '#22c55e', icon: '🌀', label: "לבירינת'"          },
  { key: 'ropesAndLadders',url: 'https://ropes-and-ladders.onrender.com/',      color: '#f97316', icon: '🎲', label: 'חבלים ונחשים'     },
  { key: 'codeLearn',      url: 'https://code-learn-ddjt.onrender.com/',        color: '#a855f7', icon: '💻', label: 'CodeLearn'         },
]

// ─── Contact info — שנה כאן ───
const PHONE     = '052-850-8830'
const PHONE_RAW = '972528508830'
const EMAIL     = 'yizik.info@gmail.com'
const WA_MSG    = encodeURIComponent('היי יזיק, ראיתי את האתר שלך ורוצה לשמוע עוד על דפי נחיתה 🙂')
const WA_URL    = `https://wa.me/${PHONE_RAW}?text=${WA_MSG}`

// ─── Features ───
const features = [
  { icon: '🎨', label: 'עיצוב מותאם למותג' },
  { icon: '📱', label: 'מותאם למובייל' },
  { icon: '💬', label: 'חיבור לוואטסאפ' },
  { icon: '📋', label: 'טופס יצירת קשר' },
  { icon: '💰', label: 'מחיר הוגן' },
  { icon: '🤝', label: 'ליווי אישי' },
]

// ─── Slider ───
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
    <div className="slider" role="region" aria-label="תיק עבודות">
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

      <div className="slider-dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`dot${currentSlide.value === i ? ' active' : ''}`}
            onClick={() => go(i)}
            aria-label={`שקופית ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

// ─── Contact Panel ───
function ContactPanel() {
  return (
    <aside className="contact-panel" aria-label="יצירת קשר">

      <div className="cp-top">
        <div className="cp-avatar">י</div>
        <div>
          <div className="cp-name">יזיק</div>
          <div className="cp-role">בונה דפי נחיתה מקצועיים</div>
        </div>
      </div>

      <div className="cp-divider" />

      <div className="cp-cta-label">רוצה דף נחיתה לעסק שלך?</div>
      <div className="cp-cta-sub">שלח הודעה ואחזור אליך תוך שעה</div>

      <a className="cp-wa-btn" href={WA_URL} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        שלח הודעה בוואטסאפ
      </a>

      <a className="cp-phone-btn" href={`tel:+${PHONE_RAW}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.93 19.79 19.79 0 01.12 .27a2 2 0 011.97-2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 6.37a16 16 0 006.72 6.72l1.46-1.36a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
        </svg>
        {PHONE}
      </a>

      <a className="cp-email-btn" href={`mailto:${EMAIL}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="2"/>
          <path d="M2 7l10 7 10-7"/>
        </svg>
        {EMAIL}
      </a>

      <div className="cp-divider" />

      <div className="cp-trust">
        <div className="cp-trust-item"><span>⚡</span>תשובה תוך שעה</div>
        <div className="cp-trust-item"><span>🎯</span>ייעוץ ראשוני חינם</div>
        <div className="cp-trust-item"><span>🔒</span>פרטיות מלאה</div>
        <div className="cp-trust-item"><span>✅</span>ללא התחייבות</div>
      </div>

      <div className="cp-footer">
        © {new Date().getFullYear()} יזיק | דפי נחיתה מקצועיים
      </div>

    </aside>
  )
}

// ─── App ───
export default function App() {
  return (
    <>
      <div className="bg-layer"     aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />

      <div className="page">

        {/* ══ LEFT ══ */}
        <main className="left-panel" aria-label="מידע על השירות">

          {/* floating decorations */}
          <div className="deco deco-wa" aria-hidden="true">
            <div className="deco-wa-icon">💬</div>
            <div>
              <div style={{ fontWeight: 800, color: '#1eb954', fontSize: '0.72rem' }}>✓ Confirmed</div>
              <div style={{ color: '#6b7c96', fontSize: '0.68rem' }}>לקוח חדש נשלח!</div>
            </div>
          </div>

          <div className="deco deco-stat" aria-hidden="true">
            <div>
              <div className="deco-stat-num">↑ 3×</div>
              <div className="deco-stat-label">יותר פניות</div>
            </div>
            <div style={{ fontSize: '1.6rem' }}>📈</div>
          </div>

          <div className="panel-top">
            <div className="logo">⚡ יזיק | דפי נחיתה</div>
            <div className="badge">
              <span className="badge-dot" aria-hidden="true" />
              עיצוב מקצועי · שירות אישי · מחיר הוגן
            </div>
          </div>

          <div className="panel-hero">
            <h1 className="main-title">
              <span className="t-white">עסק קטן ראוי</span>
              <span className="t-grad">לנוכחות גדולה באינטרנט</span>
            </h1>
            <p className="main-subtitle">
              דפי נחיתה מעוצבים שמביאים יותר לקוחות —
              בלי להשקיע אלפי שקלים.
            </p>
          </div>

          <div className="portfolio-label">
            <span className="portfolio-line" />
            <span>עבודות אחרונות</span>
            <span className="portfolio-line" />
          </div>

          <Slider />

          <ul className="features-list" aria-label="מה כולל השירות">
            {features.map((f, i) => (
              <li className="feat-item" key={i}>
                <span className="feat-icon" aria-hidden="true">{f.icon}</span>
                {f.label}
              </li>
            ))}
          </ul>

        </main>


        {/* ══ RIGHT ══ */}
        <ContactPanel />

      </div>
    </>
  )
}
