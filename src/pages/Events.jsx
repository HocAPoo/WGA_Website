import FadeIn from '../components/FadeIn/FadeIn'
import Hero from '../components/Hero/Hero.jsx'
import './Events.css'
import EventHero from '../components/EventHero/EventHero.jsx'
import EventTimeline from '../components/EventTimeline/EventTimeline.jsx'
import Button from '../components/Button/Button.jsx'

const scrollToCalendar = () => document.getElementById('calendar')?.scrollIntoView({ behavior: 'smooth' })

const TIMELINE_EVENTS = [
  {
    id: 'pokeswap',
    title: 'TCG Marketplace 2026',
    tag: 'Weekly',
    color: 'var(--accent-3)',
    game: 'Pokémon TCG',
    format: 'Drop-in trading',
    entry: 'Free',
    room: 'HUB Room 250',
    time: '12:30 PM-8:00 PM',
    date: '2026-11-14', // TODO: set the next real date, e.g. '2026-10-07'
    description: "Gamers, collectors, and curious newcomers, this one's for you! Join the UW gaming community in our bigger-than-ever space to browse cards, dice, minis, retro finds, and more. Bring your friends and your wishlist! Got something to sell? More space means more crowds and more visibility for vendors. Tables are limited, so fill out our Vendor Interest Form to claim yours.",
    image: './WGA/Pokeswap/pokeswap3.png',
    imageAspect: '3 / 4',
  },
  {
    id: 'tournaments',
    title: 'TCG Marketplace 2027',
    tag: 'Monthly',
    color: 'var(--accent)',
    game: 'SF6 · Smash Ultimate · Valorant',
    format: 'Open bracket',
    entry: 'Free',
    room: 'See calendar',
    time: '6 PM',
    date: null, // TODO: set the next real date, e.g. '2026-10-25'
    description: 'Catch the action in thrilling tournaments and be the first to try exciting new games. Open brackets across SF6, Smash Ultimate, and Valorant.',
    image: './WGA/Gaming_Tournament/image 1.jpg',
    imageAspect: '3 / 2',
  },
  {
    id: 'panels',
    title: 'Guest Panels',
    tag: 'Quarterly',
    color: 'var(--accent-2)',
    game: 'Industry guests',
    format: 'Panel + Q&A',
    entry: 'Free',
    room: 'See calendar',
    time: 'TBA',
    date: null, // TODO: set the next real date
    description: "HuskyX loves to bring out influential talent within the gaming sphere — industry experts, creators, and innovators sharing their stories and insights, plus exclusive meet-and-greets.",
    image: './WGA/HuskyExpo/Guest Panels/image 1.jpg',
    imageAspect: '3 / 2',
  },
]

export default function Events() {
  const dated = TIMELINE_EVENTS
    .filter(ev => ev.date)
    .map(ev => ({ ...ev, date: new Date(`${ev.date}T00:00:00`) }))
    .sort((a, b) => a.date - b.date)
  const undated = TIMELINE_EVENTS.filter(ev => !ev.date)
  const ordered = [...dated, ...undated]
  const nextEvent = dated[0]

  return (
    <div className="events-page">

      {/* ── Hero ── */}
      <Hero
        images={[
          './WGA/HuskyExpo/GamingTournaments/image 3.jpg',
          './WGA/HuskyExpo/Cosplay Contest/image 1.jpg',
          './WGA/HuskyExpo/Artist Alley/image 2.jpg',
        ]}
        title={<>Upcoming <span style={{ color: 'var(--accent-3)' }}>Events</span></>}
      />

      {/* ── Marquee ── */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>
            Pokeswap <span className="dot">◆</span> Gaming Tournaments <span className="dot">◆</span> Guest Panels <span className="dot">◆</span> Streams <span className="dot">◆</span> Watch Parties <span className="dot">◆</span> HuskyX <span className="dot">◆</span>
          </span>
          <span>
            Pokeswap <span className="dot">◆</span> Gaming Tournaments <span className="dot">◆</span> Guest Panels <span className="dot">◆</span> Streams <span className="dot">◆</span> Watch Parties <span className="dot">◆</span> HuskyX <span className="dot">◆</span>
          </span>
        </div>
      </div>

      {/* ── Event timeline ── */}
      <section className="section events-timeline-section">
        <div className="wrap">
          <h3 className="timeline-rail__heading">Coming up next</h3>
          {/* <FadeIn as="div" className="section-head">
            <div>
              <div className="eyebrow">What's next</div>
              <h2 className="section-title">Our Next Event</h2>
            </div>
          </FadeIn> */}

          {nextEvent && <EventHero event={nextEvent} onLearnMore={scrollToCalendar} />}
        </div>
      </section>

      
      {/*Commented for later work*/}
      {/* <section className='section'>
        <div className="wrap">
          <EventTimeline events={ordered} nextEvent={nextEvent} onLearnMore={scrollToCalendar} />
        </div>
      </section> */}

      {/* ── Google Calendar ── */}
      <section className="events-calendar" id="calendar">
        <div className="wrap">
          <FadeIn as="div" className="section-head">
            <div>
              <h2 className="section-title">Sync your calendar</h2>
            </div>
          </FadeIn>
          <FadeIn as="div" className="events-calendar__frame-wrap">
            <iframe
              src="https://calendar.google.com/calendar/embed?src=87b39271a7e79530d43575c0b331257b7e0e0e16849d37a181f2941c3b8754b6%40group.calendar.google.com&ctz=America%2FLos_Angeles"
              className="events-calendar__iframe"
              title="WGA Events Calendar"
              frameBorder="0"
              scrolling="no"
            />
          </FadeIn>
        </div>
      </section>

    </div>
  )
}
