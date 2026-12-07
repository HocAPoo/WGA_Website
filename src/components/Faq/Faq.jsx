import { useId, useState } from 'react'
import './Faq.css'

export default function Faq({ items, title = 'FAQ', intro, defaultOpen = 0 }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen)
  const baseId = useId()

  const toggle = i => setOpenIndex(prev => (prev === i ? null : i))

  return (
    <section className="section faq-section">
      <div className="wrap faq">
        <div className="faq-intro">
          <h2 className="faq-intro__title">{title}</h2>
          <p className="header-desc">
            {intro ?? (
              <>
                Still have a question? Ask us on{' '}
                <a href="https://discord.gg/w2vCxXRYs" target="_blank" rel="noopener noreferrer">Discord</a>.
              </>
            )}
          </p>
        </div>

        <div className="faq-list">
          {items.map((item, i) => {
            const open = openIndex === i
            const triggerId = `${baseId}-trigger-${i}`
            const panelId = `${baseId}-panel-${i}`
            return (
              <div className="faq-item" key={i}>
                <button
                  type="button"
                  className="faq-trigger"
                  id={triggerId}
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => toggle(i)}
                >
                  <span className="faq-q">{item.q}</span>
                  <span className="faq-icon" aria-hidden="true">{open ? '−' : '+'}</span>
                </button>
                {open && (
                  <div className="faq-panel" role="region" id={panelId} aria-labelledby={triggerId}>
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
