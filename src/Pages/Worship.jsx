import React from 'react'
import { Link } from 'react-router-dom'
import celebration from '../Images/celebration3.jpg'
import worshipTeam from '../Images/worship.jpg'
import worshipGathering from '../Images/worship3.jpg'
import worshipWide from '../Images/worship22.jpg'
import worshipVideo from '../video/worship.mp4'
import './Worship.css'

const worshipMoments = [
  { image: celebration, alt: 'A church member leading a song during a gathering' },
  { image: worshipTeam, alt: 'Members of the worship team singing together' },
  { image: worshipGathering, alt: 'Church members gathered around music during worship' },
]

const Worship = () => {
  return (
    <main className="worship-page">
      <section className="worship-hero" aria-labelledby="worship-title">
        <div className="worship-hero-copy">
          <p className="worship-eyebrow">Worship ministry</p>
          <h1 id="worship-title">Meet our worship team</h1>
          <p>
            Through music, singing and shared praise, our worship team helps bring
            the church community together.
          </p>
          <Link className="worship-button" to="/contact">
            Get in touch <span aria-hidden="true">→</span>
          </Link>
        </div>
        <img
          className="worship-hero-image"
          src={worshipWide}
          alt="The worship team leading the congregation in song"
        />
      </section>

      <aside className="worship-scripture" aria-label="Scripture reference">
        <span className="worship-scripture-mark" aria-hidden="true">“</span>
        <div>
          <p className="worship-eyebrow">Praise and thanksgiving</p>
          <p className="worship-scripture-reference">2 Chronicles 5:13</p>
        </div>
      </aside>

      <section className="worship-gallery" aria-labelledby="worship-gallery-title">
        <header className="worship-section-heading">
          <p className="worship-eyebrow">Life in worship</p>
          <h2 id="worship-gallery-title">Praising God together</h2>
          <p>Some moments from worship and fellowship at Zukolwakhe Church.</p>
        </header>
        <div className="worship-gallery-grid">
          {worshipMoments.map(({ image, alt }, index) => (
            <figure className="worship-gallery-item" key={image}>
              <img src={image} alt={alt} loading="lazy" />
              <figcaption>0{index + 1}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="worship-video-section" aria-labelledby="worship-video-title">
        <div className="worship-video-copy">
          <p className="worship-eyebrow">A moment from Sunday</p>
          <h2 id="worship-video-title">Worship in song</h2>
          <p>Watch a moment of music and praise from a church gathering.</p>
        </div>
        <video controls preload="metadata" poster={worshipWide}>
          <source src={worshipVideo} type="video/mp4" />
          Your browser does not support HTML video.
        </video>
      </section>

      <section className="worship-cta">
        <div>
          <p className="worship-eyebrow">Share your gifts</p>
          <h2>Interested in worship or music?</h2>
          <p>Contact the church to find out more.</p>
        </div>
        <Link className="worship-button worship-button-outline" to="/contact">
          Contact us <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  )
}

export default Worship
