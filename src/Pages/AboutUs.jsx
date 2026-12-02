import React from 'react'
import { Link } from 'react-router-dom'
import service from '../Images/zkservice.jpg'
import worship from '../Images/worship2.jpg'
import fellowship1 from '../Images/fellowship1.jpg'
import fellowship2 from '../Images/fellowship2.jpg'
import fellowship3 from '../Images/fellowship3.jpg'
import fellowship4 from '../Images/fellowship4.jpg'
import './AboutUs.css'

const fellowshipPhotos = [
  { image: fellowship1, alt: 'Church members gathered for a worship service' },
  { image: fellowship2, alt: 'Church members praying and supporting one another' },
  { image: fellowship3, alt: 'Church members spending time together' },
  { image: fellowship4, alt: 'Members of the church community gathered together' },
]

const AboutUs = () => {
  return (
    <main className="about-page">
      <section className="about-hero">
        <img
          className="about-hero-image"
          src={service}
          alt="The Zukolwakhe church community gathered for a service"
        />
        <div className="about-hero-content">
          <p className="about-eyebrow">Who we are</p>
          <h1>A church family in Khayelitsha</h1>
          <p>Growing together through the Gospel of Jesus.</p>
          <div className="about-hero-actions">
            <Link className="about-button about-button-primary" to="/mission">Our mission</Link>
            <Link className="about-button about-button-secondary" to="/ministries">Explore ministries</Link>
          </div>
        </div>
      </section>

      <section className="about-story">
        <div className="about-story-copy">
          <p className="about-eyebrow">Our heart</p>
          <h2>Faith that transforms lives</h2>
          <p>
            Zukolwakhe Church is rooted in Khayelitsha. Our heart is to see lives transformed
            through the Gospel of Jesus, serving our community and growing together in faith.
          </p>
          <Link className="about-text-link" to="/mission">
            Read our mission <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="about-story-image">
          <img src={worship} alt="The church congregation worshipping together" />
        </div>
      </section>

      <section className="about-fellowship" aria-labelledby="about-fellowship-title">
        <div className="about-section-heading">
          <p className="about-eyebrow">Life together</p>
          <h2 id="about-fellowship-title">We value fellowship</h2>
          <p>We make space to gather, encourage one another and share life as a church community.</p>
        </div>
        <div className="about-fellowship-grid">
          {fellowshipPhotos.map(({ image, alt }, index) => (
            <figure className="about-fellowship-photo" key={image}>
              <img src={image} alt={alt} loading="lazy" />
              <figcaption>0{index + 1}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="about-next-step">
        <div>
          <p className="about-eyebrow">Find your place</p>
          <h2>There’s room to grow together.</h2>
          <p>Discover the ways to connect and serve in our church family.</p>
        </div>
        <Link className="about-button about-button-primary" to="/ministries">
          Explore our ministries <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  )
}

export default AboutUs
