import './Hero.css'

export default function Hero({ images, title }) {
  return (
    <section className="collage-hero">
      <div className="collage-hero__collage" aria-hidden="true">
        {images.slice(0, 3).map((src, i) => (
          <img key={i} src={src} alt="" />
        ))}
      </div>
      <div className="collage-hero__scrim" aria-hidden="true" />
      <div className="wrap">
        <div className="collage-hero__inner">
          <h1 className="hero-header">{title}</h1>
        </div>
      </div>
    </section>
  )
}
