import React from 'react'
import { Link } from 'react-router-dom'
import africa from '../Images/africa.png'
import ZA from '../Images/ZA.png'
import WC from '../Images/WC.png'
import './MissionStatement.css'

const regions = [
  { title: 'Africa', detail: 'Our continent', image: africa, alt: 'Outline map of Africa' },
  { title: 'South Africa', detail: 'Our country', image: ZA, alt: 'Outline map of South Africa' },
  { title: 'Western Cape', detail: 'Khayelitsha and beyond', image: WC, alt: 'Map of the Western Cape, with Khayelitsha marked' },
]

const MissionStatement = () => {
  return (
    <section className="mission-page" aria-labelledby="mission-page-title">
      <div className="mission-page-inner">
        <header className="mission-page-header">
          <p className="mission-eyebrow">Our heart and calling</p>
          <h1 className="abt" id="mission-page-title">About Us</h1>
          <span className="mission-heading-rule" aria-hidden="true" />
        </header>

        <div className="mission-statement-card">
          <p className="mission-card-label">Our mission</p>
          <p className="missionStatement">
            To be a <span>local church</span> that transforms lives through the Gospel of Jesus,
            amongst the people of Khayelitsha and regions beyond.
          </p>
        </div>

        <div className="mission-reach">
          <div className="mission-reach-heading">
            <div>
              <p className="mission-eyebrow">Rooted here, reaching beyond</p>
              <h2>Our community and our wider home</h2>
            </div>
            <p>Our calling begins in Khayelitsha and reaches across the Western Cape, South Africa and beyond.</p>
          </div>

          <div className="mission-region-grid">
            {regions.map(({ title, detail, image, alt }, index) => (
              <article className="mission-region-card" key={title}>
                <span className="mission-region-number">0{index + 1}</span>
                <img src={image} alt={alt} />
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </div>

        <Link className="mission-learn-more" to="/zukolwakhe">
          Discover our church <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}

export default MissionStatement
