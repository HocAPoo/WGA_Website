import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowCircleUpRight20Filled } from '@fluentui/react-icons'
import { Calendar20Filled } from '@fluentui/react-icons'
import { ArrowRight20Filled } from '@fluentui/react-icons'
import { PlayCircle48Filled } from '@fluentui/react-icons'
import { Mail20Regular } from '@fluentui/react-icons'
import './Home.css'
import '../styles/index.css'

const BASE = import.meta.env.BASE_URL

const SPONSORS = [
  { name: 'ASUW',                   img: './WGA/HX_Homepage/sponsors-2026/asuw.png'                   },
  { name: 'Emerald City Card Show', img: './WGA/HX_Homepage/sponsors-2026/emerald-city-card-show.jpg' },
  { name: 'The Hub',                img: './WGA/HX_Homepage/sponsors-2026/the-hub.png'                },
  { name: 'Lanfest',                img: './WGA/HX_Homepage/sponsors-2026/lanfest.png'                },
  { name: 'Pepsi',                  img: './WGA/HX_Homepage/sponsors-2026/pepsi.png'                  },
  { name: 'WGA',                    img: './WGA/HX_Homepage/sponsors-2026/wga.png'                    },
  { name: 'Sony',                   img: './WGA/HX_Homepage/sponsors-2026/sony.png'                   },
]

const EVENTS = [
  {
    name: 'Pokeswap',
    kana: 'ポケスワップ',
    sticker: 'REGULAR',
    tag: 'WEEKLY',
    when: 'Tuesdays · 7pm',
    desc: 'Trade cards, build decks, and connect with fellow Pokémon TCG fans at our weekly HUB meetup. Hunt for rare finds or offload duplicates — our community makes it easy, fun, and secure.',
    color: 'var(--accent-3)',
    img: './WGA/HuskyExpo/Artist Alley/image 1.JPG',
  },
  {
    name: 'Tournaments',
    kana: 'トーナメント',
    sticker: 'BRACKET',
    tag: 'MONTHLY',
    when: 'Last Saturday of the month',
    desc: 'Open brackets across TFT, League of Legends, 2XKO, Guilty Gear Strive, and Valorant. Final bracket contenders are streamed.',
    color: 'var(--accent)',
    img: './WGA/Gaming_Tournament/image 1.jpg',
  },
  {
    name: 'Guest Speakers',
    kana: 'ゲストトーク',
    sticker: 'PANEL',
    tag: 'QUARTERLY',
    when: 'Check calendar',
    desc: 'Designers, comp players, journalists, and indie devs from across the PNW. Past guests: studio leads, EVO veterans, more.',
    color: 'var(--accent-2)',
    img: './WGA/HuskyExpo/Guest Panels/image 1.jpg',
  },
  {
    name: 'Streams',
    kana: 'ライブ配信',
    sticker: 'TWITCH',
    tag: 'ALWAYS ON',
    when: 'Tues / Thurs / Sun',
    desc: 'We stream team scrimages, watch parties, and tournament finals. Subscribe on Twitch!',
    color: 'var(--mint)',
    img: './WGA/HuskyExpo/GamingTournaments/image 2.jpg',
  },
]

export default function Home() {
  const trailerRef = useRef(null)
  const [trailerVisible, setTrailerVisible] = useState(false)
  const [trailerShouldLoad, setTrailerShouldLoad] = useState(false)
  const [trailerUserPaused, setTrailerUserPaused] = useState(false)

  useEffect(() => {
    const el = trailerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setTrailerVisible(entry.isIntersecting)
        if (entry.isIntersecting) setTrailerShouldLoad(true)
      },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = trailerRef.current
    if (!el || !trailerShouldLoad) return
    if (trailerVisible && !trailerUserPaused) el.play().catch(() => {})
    else el.pause()
  }, [trailerVisible, trailerShouldLoad, trailerUserPaused])

  const handleTrailerClick = () => setTrailerUserPaused((paused) => !paused)

  return (
    <div className="home">

      {/* ── Hero ── */}
      <section className="home-hero" style={{ backgroundImage: `url('${BASE}WGA/HuskyExpo/About/huskyx-hero.webp')` }}>
        <div className="wrap">
          <div className="home-hero__content">
            <img className='main-hero-logo' src='./WGA/base/Logo.png'></img>
            <h1 className="main-hero-header">
              BUILT BY
              <span className="pink">PLAYERS</span>
            </h1>
            <p className="main-hero-sub-header light">
              WGA is the nexus of all things gaming, esports, and pop culture at the UW. 
            </p>
            <div className="home-hero__buttons">
              <Link to="/join" className="primary-button">
                JOIN THE EXPO
                <ArrowCircleUpRight20Filled className="primary-button__icon" />
              </Link>
              <Link to="/huskyexpo" className="secondary-button">LEARN ABOUT HUSKYX</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Marquee ── */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>
            Washington Gaming Association <span className="dot">◆</span> HuskyX 2026 <span className="dot">◆</span> Tournaments <span className="dot">◆</span> Pokeswap <span className="dot">◆</span> Artist Alley <span className="dot">◆</span> Guest Panels <span className="dot">◆</span> UW Seattle <span className="dot">◆</span>
          </span>
          <span>
            Washington Gaming Association <span className="dot">◆</span> HuskyX 2026 <span className="dot">◆</span> Tournaments <span className="dot">◆</span> Pokeswap <span className="dot">◆</span> Artist Alley <span className="dot">◆</span> Guest Panels <span className="dot">◆</span> UW Seattle <span className="dot">◆</span>
          </span>
        </div>
      </div>

      {/* ── HuskyX Teaser ── */}
      <section className="home-huskyx">
        <div className="wrap">
          <div className="hx-teaser-grid">
            <div className="hx-teaser-text">
              <div className="eyebrow" style={{ color: 'var(--bg)' }}>Yearly Event</div>
              <h2 className="display hx-teaser-title">
                HUSKY<span style={{ color: 'var(--accent-3)' }}>X</span>
              </h2>
              <p style={{ fontSize: 17, marginTop: 20, maxWidth: 520, opacity: .9, lineHeight: 1.65 }}>
                Once a year we take over the HUB ballroom for a 11-hour gauntlet. Three tournament
                brackets, one cosplay contest, a full artist alley, and guest panels — all under one roof.
              </p>
              <div className="hx-teaser-stats">
                <div>
                  <b>3</b>
                  <span className="hx-stat-label">Tournaments</span>
                </div>
                <div>
                  <b>40+</b>
                  <span className="hx-stat-label">Artists</span>
                </div>
                <div>
                  <b>1.2k</b>
                  <span className="hx-stat-label">Attendees</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
                <Link to="/huskyexpo" className="primary-button">HUSKYX 2026 SCHEDULE
                  <Calendar20Filled className="primary-button__icon" />
                </Link>
                <a href="https://forms.gle/CXyuJJNf4PyWFXbL8" target="_blank" rel="noopener noreferrer"
                   className="secondary-button-dark" style={{ color: 'var(--bg)', borderColor: 'var(--bg)' }}>
                  COSPLAY SIGN UP
                </a>
              </div>
            </div>

            <div className="hx-teaser-art">
              <div className="home-hx-collage">
                <div className="home-hx-collage__main">
                  <video
                    ref={trailerRef}
                    src={trailerShouldLoad ? `${BASE}WGA/HuskyExpo/Videos/huskyx-trailer.webm` : undefined}
                    onClick={handleTrailerClick}
                    muted
                    loop
                    preload="none"
                    playsInline
                  />
                  {trailerUserPaused && (
                    <div className="home-hx-collage__pause-overlay">
                      <PlayCircle48Filled />
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ── Events ── */}
      <section className="section home-events">
        <div className="wrap">
          <div className="section-head show-on-scroll">
            <div>
              <div className="eyebrow auto-show">What we do</div>
              <h2 className="section-title">
                EVENTS<br />
                FOR EVERY <span className="accent">PLAYER.</span>
              </h2>
            </div>
            <Link to="/events" className="secondary-button-light">EVENT SCHEDULE
              <ArrowRight20Filled className="primary-button__icon" />
            </Link>
          </div>

          <div className="home-events-grid">
            {EVENTS.map((e, i) => (
              <article
                key={i}
                className="home-event-card panel"
                style={{ '--card-c': e.color }}
              >
                {/* Colored circle bleed — top right */}
                <div className="home-event-card__blob" />

                <div className="home-event-card__name">{e.name}</div>

                <img src={e.img} alt={e.name} className="home-event-card__img" />

                <p className="home-event-card__desc">{e.desc}</p>

                <div className="home-event-card__foot">
                  <Link to="/events" className="home-event-card__link">Learn more →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sponsors ── */}
      <section className="section home-sponsors">
        <div className="wrap">
          <div className="section-head show-on-scroll">
            <div>
              <p className="eyebrow light">Backed by</p>
              <h2 className="section-title light">
                OUR <span className="accent">SPONSORS.</span>
              </h2>
            </div>
            <a href="mailto:wgauw@uw.edu" className="secondary-button">SPONSOR US 
              <ArrowRight20Filled className="primary-button__icon" />
            </a>
          </div>

          <div className="home-sponsors__grid">
            {SPONSORS.map(s => (
              <div key={s.name} className="home-sponsor-tile">
                <img src={s.img} alt={s.name} />
              </div>
            ))}
          </div>

          <div className="home-sponsors__cta light">
            <p className="eyebrow light">Partner with WGA</p>
            <h3 className="display" style={{ fontSize: 36, margin: '12px 0', lineHeight: .95 }}>
              REACH 400+ STUDENT GAMERS.
            </h3>
            <p className='desc'>
              We're always looking for sponsors who care about competitive games, community, and the next generation of players.
            </p>
            <a href="mailto:wgauw@uw.edu" className="primary-button" style={{ marginTop: 20 }}>
              <Mail20Regular className="primary-button__icon"/>
              Get in touch
            </a>
          </div>
        </div>
      </section>

      {/* ── Join CTA ── */}
      <section className="section home-join">
        <div className="wrap">
          <div className="home-join__grid">
            <div>
              <div className="eyebrow">Get involved</div>
              <h2 className="display" style={{ fontSize: 'clamp(52px, 9vw, 130px)', lineHeight: 1.05, marginTop: 8 }}>
                GET <span style={{ color: '#C084FC' }}>IN</span><br />
                THE GAME.
              </h2>
              <p style={{ fontSize: 17, marginTop: 22, maxWidth: 520, color: '#ffffff' }}>
                Three ways in — <strong>sponsor</strong> the season, <strong>co-host</strong> an event
                as a partner RSO, or <strong>join</strong> the production team running the show.
              </p>
              <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
                <Link to="/join" className="secondary-button">SPONSOR →</Link>
                <Link to="/join" className="secondary-button-dark">RSO HOSTS →</Link>
                <Link to="/join" className="secondary-button-dark">PRODUCTION CREW →</Link>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img
                src={`${BASE}WGA/base/Logo.png`}
                alt="WGA Logo"
                className="home-join__logo"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section className="home-contact">
        <div className="wrap">
          <div className="home-contact__head">
            <div>
              <div className="eyebrow">Get in touch</div>
              <h2 className="home-contact__title">
                SAY <span style={{ color: 'var(--accent)' }}>HEY.</span>
              </h2>
            </div>
            <p style={{ fontSize: 16, maxWidth: 380, alignSelf: 'end', color: 'var(--ink-2)' }}>
              Questions, ideas, press, partnerships — drop us a line. We answer within 48 hours, weekdays.
            </p>
          </div>

          <div className="home-contact__list">
            <a href="mailto:wgauw@uw.edu" className="home-contact__row">
              <div className="home-contact__icon-wrap">
                <img src={`${BASE}WGA/base/mail.png`} alt="Email" />
              </div>
              <div className="home-contact__row-info">
                <span className="home-contact__row-title">wgauw@uw.edu</span>
                <span className="home-contact__row-sub">General + everything else</span>
              </div>
              <span className="home-contact__arrow" aria-hidden="true">→</span>
            </a>
            <a href="https://www.twitch.tv/wgauw" target="_blank" rel="noopener noreferrer" className="home-contact__row">
              <div className="home-contact__icon-wrap">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z"/>
                </svg>
              </div>
              <div className="home-contact__row-info">
                <span className="home-contact__row-title">twitch.tv/wgauw</span>
                <span className="home-contact__row-sub">Live Tues / Thurs / Sun</span>
              </div>
              <span className="home-contact__arrow" aria-hidden="true">→</span>
            </a>
            <a href="https://discord.gg/w2vCxXRYs" target="_blank" rel="noopener noreferrer" className="home-contact__row">
              <div className="home-contact__icon-wrap">
                <img src={`${BASE}WGA/base/Discord.png`} alt="Discord" />
              </div>
              <div className="home-contact__row-info">
                <span className="home-contact__row-title">discord.gg/wgauw</span>
                <span className="home-contact__row-sub">Join the community</span>
              </div>
              <span className="home-contact__arrow" aria-hidden="true">→</span>
            </a>
            <a href="https://www.instagram.com/wgauw/" target="_blank" rel="noopener noreferrer" className="home-contact__row">
              <div className="home-contact__icon-wrap">
                <img src={`${BASE}WGA/base/instagram.png`} alt="Instagram" />
              </div>
              <div className="home-contact__row-info">
                <span className="home-contact__row-title">instagram.com/wgauw</span>
                <span className="home-contact__row-sub">Photos, reels & updates</span>
              </div>
              <span className="home-contact__arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}
