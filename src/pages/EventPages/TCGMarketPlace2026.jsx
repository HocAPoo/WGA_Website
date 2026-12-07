import { Link } from 'react-router-dom'
import EventHero from '../../components/EventHero/EventHero'
import Button from '../../components/Button/Button'
import FadeIn from '../../components/FadeIn/FadeIn'
import GettingThere from '../../components/GettingThere/GettingThere'
import Faq from '../../components/Faq/Faq'
import './TCGMarketPlace2026.css'

function formatShortDate(date) {
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

const EVENT = {
  id: 'tcg-marketplace-2027',
  title: 'TCG Marketplace 2027',
  tag: 'Weekly',
  color: 'var(--accent-3)',
  game: 'In-person',
  format: 'Drop-in trading',
  entry: 'Free',
  room: 'HUB Room 250',
  time: '12:30 PM-8:00 PM',
  date: new Date('2026-11-14T00:00:00'),
  description: "Gamers, collectors, and curious newcomers, this one's for you! Join the UW gaming community in our bigger-than-ever space to browse cards, dice, minis, retro finds, and more. Got something to sell? More space means more crowds and more visibility for vendors. Tables are limited, so fill out our Vendor Interest Form to claim yours.",
  image: './WGA/Pokeswap/pokeswap3.png',
}

const GAMES = [
  { name: 'Pokémon TCG' },
  { name: 'Magic: The Gathering' },
  { name: 'Sorcery: Contested Realm' },
  { name: 'Riftbound'},
  
]

const THINGS_TO_DO = [
  {
    title: 'Tournaments',
    desc: 'Bracketed events across the featured games. Everyone of all skill levels are welcome.',
    image: './WGA/Pokeswap/pokeswap-tournament.png',
    color: 'var(--accent)',
  },
  {
    title: 'Open Play',
    desc: 'Drop-in tables all afternoon. Bring a deck, find an opponent, learn a new game.',
    image: './WGA/Pokeswap/pokeswap2.png',
    color: 'var(--accent-2)',
  },
  {
    title: 'Card Vendors',
    desc: 'Singles, sealed product and supplies from local TCG retailers.',
    image: './WGA/Pokeswap/pokeswap.png',
    color: 'var(--accent-3)',
  },
  {
    title: 'Artist Alley',
    desc: 'Independent artists and creators with prints, playmats, alters and TCG-inspired merch.',
    image: './WGA/HuskyExpo/Artist Alley/image 1.JPG',
    color: 'var(--mint)',
  },
]

const VENDOR_CATEGORIES = [
  'TCG retailers and vendors',
  'Independent artists and creators with TCG-related merchandise',
  'Other trading card game and tabletop gaming community partners',
]

const HUB_PINS = [
  { label: 'HUB · Event', lat: 47.65545, lng: -122.30503, kind: 'main' },
  { label: 'Central Plaza Garage', lat: 47.6573, lng: -122.3127, kind: 'parking' },
  { label: 'Padelford Garage (N20/N21)', lat: 47.6598, lng: -122.3037, kind: 'parking' },
  { label: 'N22 · Disability parking', lat: 47.6563, lng: -122.3046, kind: 'parking' },
  { label: 'UW Station (Link)', lat: 47.6496, lng: -122.3037, kind: 'transit' },
  { label: 'U District Station (Link)', lat: 47.6604, lng: -122.3141, kind: 'transit' },
]

const HUB_ROUTES = [
  {
    title: 'Link light rail',
    tag: 'Recommended',
    tone: 'pink',
    lines: [
      { text: 'UW Station, near Husky Stadium', meta: '~15 min walk' },
      { text: 'U District Station, on Brooklyn Ave', meta: '~15 min walk' },
    ],
  },
  {
    title: 'Parking',
    tag: 'Free after noon',
    tone: 'blue',
    lines: [
      { text: 'Central Plaza Garage (C02–C04), the closest option', meta: 'Free after 12 PM · $14 before' },
      { text: 'Padelford Garage (N20/N21), the backup if Central Plaza is full', meta: 'Free after 12 PM' },
      { text: 'Lot N22, next to the HUB', meta: 'Accessible permits only' },
    ],
  },
  {
    title: 'Good to know',
    tag: 'Nov 14',
    tone: 'neutral',
    lines: [
      { text: 'No home football game that day, so campus traffic should be normal' },
      { text: 'Pay with the PayByPhone app if you arrive before noon' },
    ],
  },
]

const FAQ_ITEMS = [
  {
    q: 'Does it cost anything to get in?',
    a: "Nope — TCG Marketplace is free to attend and free to trade. It's a drop-in event, so there's no entry fee or registration required.",
  },
  {
    q: 'Will there be food and drinks?',
    a: 'The HUB has its own food court on-site, so you’re covered. Remember to refrain from eating and drinking near the trading tables and vendor displays.',
  },
  {
    q: 'How do I get there?',
    a: 'Take Link light rail to the U District Station or UW Station, then walk about 15 minutes to the HUB.',
  },
  {
    q: 'Is there parking nearby?',
    a: 'Central Plaza Garage is the closest option to the HUB. Rates vary by day and time, so check UW Transportation Services for current pricing before you head over.',
  },
]

export default function TCGMarketplace2026() {
  return (
    <div className="tcg-event-page">

      {/* ── Hero ── */}
      <section className="tcg-page-hero">
        <div className="tcg-page-hero__collage" aria-hidden="true">
          {/* <img src="./WGA/Pokeswap/pokeswap.png" alt="" /> */}
          
            <img src="./WGA/Pokeswap/pokeswap2.png" alt="" />
            <img src="./WGA/Pokeswap/pokeswap3.png" alt="" />

        </div>
        <div className="tcg-page-hero__scrim" aria-hidden="true" />
        <div className="tcg-page-hero__inner">
          <FadeIn as="div">
            <Link to="/events" className="tcg-event-back mono">← Back to all events</Link>
            {/* <div className="tcg-page-hero__badges mono">
              <span className="timeline-pill timeline-pill--fill" style={{ background: EVENT.color }}>
                {EVENT.game} · {EVENT.tag} event
              </span>
              <span className="timeline-pill">{EVENT.entry} entry</span>
            </div> */}
            <h1 className="event-hero-header light">TCG Marketplace 2026</h1>

            <p className="sub-header" style={{color: 'var(--accent-3)'}}>Saturday, November 14, 2026 | 12:30 PM - 8:00 PM <br/> UW Seattle, HUB (Husky Union Building) First Floor</p>
            {/* <p className="tcg-page-hero__fact-val" style={{color: 'var(--accent-3)'}}>UW Seattle, HUB (Husky Union Building) First Floor</p> */}


            <p className='header-desc grey'>
              {EVENT.description}
            </p>

            {/* <div className="tcg-page-hero__facts">
              <div className="tcg-page-hero__fact">
                <span className="tcg-page-hero__fact-label mono">Date</span>
                <span className="tcg-page-hero__fact-val">{formatShortDate(EVENT.date)}</span>
              </div>
              <div className="tcg-page-hero__fact">
                <span className="tcg-page-hero__fact-label mono">Time</span>
                <span className="tcg-page-hero__fact-val">{EVENT.time}</span>
              </div>
              <div className="tcg-page-hero__fact">
                <span className="tcg-page-hero__fact-label mono">Where</span>
                <span className="tcg-page-hero__fact-val">{EVENT.room}</span>
              </div>
            </div> */}

            <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
              <Button text={"Learn More"} color={'#7e22ce'} link={"/events/TCG-Marketplace-2026"} />
              <Button text={"Vendor Interest Form"} color={'#FFFFFF'} link={"https://docs.google.com/forms/d/e/1FAIpQLSfOhgbO8Wnz2_Rbo_FPYfS5Y2bBGqE1_4GJ65uNTObCRgyGmg/viewform"} />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Games on the floor ── */}
      <section className="section tcg-games-section">
        <div className="wrap">
          <div className="tcg-games-layout">
            <FadeIn as="div" className="tcg-games-photo-wrap">
              <div className="tcg-games-photo">
                <img src="./WGA/Pokeswap/pokeswap2.png" alt="Trading cards spread out at a past WGA event" />
              </div>
              <div className="tcg-games-photo__stamp mono">Now on<br />the table</div>
            </FadeIn>
            <div className="tcg-games-left">
              <FadeIn as="div" className="section-head">
                <div>
                  <h2 className="section-title" style={{color: "#FFFFFF"}}>What are <br/>people <br/><span className="dark-mode-purple">Playing?</span></h2>
                </div>
              </FadeIn>
              <FadeIn as="ul" className="tcg-games-list">
                {GAMES.map((g) => (
                  <li key={g.name} className="tcg-games-list__item">
                    <span className="tcg-games-list__diamond" aria-hidden="true" />
                    <span className="tcg-games-list__name" style={{color:'#FFFFFF'}}>{g.name}</span>
                    {g.tbc && <span className="sticker ink tcg-games-list__tbc">TBC</span>}
                  </li>
                ))}
                <li className="tcg-games-list__item">
                  <span className="tcg-games-list__diamond" aria-hidden="true" style={{background:'var(--accent-3)'}}/>
                  <div className="tcg-games-list__name" style={{color:'#b55fff'}}>And more, bring your favorite TCG!</div>
                </li>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ── Marquee ── */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>
            Pokémon TCG <span className="dot">◆</span> Trading <span className="dot">◆</span> Collecting <span className="dot">◆</span> HUB Room 250 <span className="dot">◆</span> Weekly <span className="dot">◆</span>
          </span>
          <span>
            Pokémon TCG <span className="dot">◆</span> Trading <span className="dot">◆</span> Collecting <span className="dot">◆</span> HUB Room 250 <span className="dot">◆</span> Weekly <span className="dot">◆</span>
          </span>
        </div>
      </div>


      {/* ── Things to do ── */}
      <section className="section tcg-event-details">
        <div className="wrap">
          <FadeIn as="div" className="section-head">
            <div>
              <h2 className="section-header">Something for everyone</h2>
                <p className='header-desc dark'>
                    Whether you're here to compete, collect, create, or just hang out, there's a spot at the table for you.
                </p>
            </div>
          </FadeIn>
          <div className="tcg-things-grid">
            {THINGS_TO_DO.map((item, i) => (
              <FadeIn
                as="div"
                key={item.title}
                className="tcg-things-card"
                style={{ backgroundImage: `url("${item.image}")` }}
              >
                <div className="tcg-things-card__scrim" />
                <div className="tcg-things-card__content">
                  {/* <span className="tcg-things-card__badge mono" style={{ background: item.color }}>
                    {String(i + 1).padStart(2, '0')}
                  </span> */}
                  <h3 className="card-header">{item.title}</h3>
                  <p className="body light">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Reserve a table ── */}
      <section className="section tcg-vendor-cta-section">
        <div className="wrap">
          <FadeIn as="div" className="tcg-vendor-cta">
            <div className="tcg-vendor-cta__grid">
              <div>
                <h2 className="tcg-vendor-cta__title">Reserve a table<br />at the HUB</h2>
                <p className="tcg-vendor-cta__desc">
                  This event offers a great opportunity to connect with students, hobbyists, collectors, and members of the UW gaming community. With our expanded space, we anticipate increased attendance and greater visibility for participating vendors.
                </p>
                <Button
                  text="Vendor Interest Form ↗"
                  color="#7e22ce"
                  link="https://docs.google.com/forms/d/e/1FAIpQLSfOhgbO8Wnz2_Rbo_FPYfS5Y2bBGqE1_4GJ65uNTObCRgyGmg/viewform"
                />
              </div>

              <ul className="tcg-vendor-cta__list">
                {VENDOR_CATEGORIES.map(cat => (
                  <li key={cat} className="tcg-vendor-cta__item">
                    <span className="tcg-vendor-cta__diamond" aria-hidden="true" />
                    {cat}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Getting to the HUB ── */}
      <GettingThere
        id="getting-here"
        title="Getting to the HUB"
        address="4001 E Stevens Way NE, Seattle"
        pins={HUB_PINS}
        routes={HUB_ROUTES}
        mapAriaLabel="Map of the HUB, parking and light rail stations"
      />

      {/* ── Closing CTA ── */}
      {/* <section className="tcg-event-cta">
        <div className="wrap tcg-event-cta__inner">
          <FadeIn as="div">
            <h2 className="display tcg-event-cta__title">
              Got a table<br />to <span style={{ color: 'var(--accent-3)' }}>fill?</span>
            </h2>
            <p className="tcg-event-cta__desc">
              Tables are limited, so vendors should claim a spot ahead of time. Everyone else — just show up and start trading.
            </p>
            <div className="tcg-event-cta__actions">
              <Button text="Vendor Interest Form" color="#FFFFFF" link="https://docs.google.com/forms/d/e/1FAIpQLSfOhgbO8Wnz2_Rbo_FPYfS5Y2bBGqE1_4GJ65uNTObCRgyGmg/viewform" />
              <Link to="/events" className="btn ghost">See the full calendar</Link>
            </div>
          </FadeIn>
        </div>
      </section> */}

      {/* ── FAQ ── */}
      <Faq items={FAQ_ITEMS} />

    </div>
  )
}
