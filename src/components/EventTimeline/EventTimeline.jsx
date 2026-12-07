import { useState } from 'react'
import FadeIn from '../FadeIn/FadeIn'
import './EventTimeline.css'

function formatDateLine(date) {
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })
}

export default function EventTimeline({ events, nextEvent, onLearnMore }) {
  const [selectedId, setSelectedId] = useState(events[1]?.id ?? events[0]?.id)
  const selected = events.find(ev => ev.id === selectedId) ?? events[0]

  return (
    <div className="timeline-layout">
      <FadeIn as="div" className="timeline-rail">
        <h3 className="timeline-rail__heading">All scheduled events</h3>
        <div className="timeline-rail__list">
          {events.map(ev => (
            <button
              key={ev.id}
              className={`timeline-row${selectedId === ev.id ? ' timeline-row--active' : ''}`}
              style={{ '--row-c': ev.color }}
              onClick={() => setSelectedId(ev.id)}
              aria-pressed={selectedId === ev.id}
            >
              <div className="timeline-row__date">
                {ev.date ? (
                  <>
                    <span className="timeline-row__weekday mono">
                      {ev.date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()}
                    </span>
                    <span className="timeline-row__day">{ev.date.getDate()}</span>
                  </>
                ) : (
                  <span className="timeline-row__tba mono">TBA</span>
                )}
              </div>
              <div className="timeline-row__rail"><span className="timeline-row__node" /></div>
              <div className="timeline-row__text">
                <div className="timeline-row__meta mono">
                  {ev.time}{ev.id === nextEvent?.id ? ' · NEXT UP' : ''}
                </div>
                <div className="timeline-row__title">{ev.title}</div>
                <div className="timeline-row__sub">{ev.game} · {ev.tag}</div>
              </div>
            </button>
          ))}
        </div>
      </FadeIn>

      {selected && (
        <FadeIn as="div" className="timeline-detail" style={{ '--detail-c': selected.color }}>
          <div className="timeline-detail__tags">
            <span className="timeline-pill timeline-pill--fill mono" style={{ background: selected.color }}>{selected.tag}</span>
            <span className="timeline-detail__when mono">
              {selected.date ? formatDateLine(selected.date) : 'Check the calendar for the next date'}
            </span>
          </div>
          <h3 className="timeline-detail__title">{selected.title}</h3>
          <p className="timeline-detail__desc">{selected.description}</p>
          <div className="timeline-facts">
            <div className="timeline-fact"><span className="timeline-fact__label mono">Format</span><span className="timeline-fact__value">{selected.format}</span></div>
            <div className="timeline-fact"><span className="timeline-fact__label mono">Entry</span><span className="timeline-fact__value">{selected.entry}</span></div>
            <div className="timeline-fact"><span className="timeline-fact__label mono">Room</span><span className="timeline-fact__value">{selected.room}</span></div>
            <div className="timeline-fact"><span className="timeline-fact__label mono">Game</span><span className="timeline-fact__value">{selected.game}</span></div>
            <div className="timeline-fact"><span className="timeline-fact__label mono">Frequency</span><span className="timeline-fact__value">{selected.tag}</span></div>
            <div className="timeline-fact"><span className="timeline-fact__label mono">Starts</span><span className="timeline-fact__value">{selected.time}</span></div>
          </div>
          <button className="btn alt" style={{ width: '100%', justifyContent: 'center' }} onClick={onLearnMore}>
            See it on the calendar ↓
          </button>
        </FadeIn>
      )}
    </div>
  )
}
