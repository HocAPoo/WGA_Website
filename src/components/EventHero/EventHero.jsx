import FadeIn from '../FadeIn/FadeIn'
import './EventHero.css'
import Button from '../Button/Button.jsx'

function formatDateLine(date) {
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })
}

export default function EventHero({ event, onLearnMore }) {
  return (
    <FadeIn as="div" className="event-hero">
      <div className="event-hero__grid">
        <div className="event-hero__content">
          <div className="event-hero__date" style={{ color: event.color }}>
            {formatDateLine(event.date)} · {event.time}
          </div>
          <h3 className="event-hero__title">{event.title}</h3>
          <p className="event-hero__desc">{event.description}</p>
          <div className="event-hero__actions">
            <Button text={"Learn More"} color={'#7e22ce'} link={"/events/TCG-Marketplace-2026"}></Button>
            <Button text={"Vendor Interest Form"} color={'#FFFFFF'} link={"https://docs.google.com/forms/d/e/1FAIpQLSfOhgbO8Wnz2_Rbo_FPYfS5Y2bBGqE1_4GJ65uNTObCRgyGmg/viewform"}></Button>
            {/* <button className="btn cream" onClick={onLearnMore}>Learn More</button> */}
          </div>
        </div>
        <div className="event-hero__art">
          <img src={event.image} alt={event.title} />
        </div>
      </div>
    </FadeIn>
  )
}
