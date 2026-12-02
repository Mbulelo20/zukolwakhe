import React from 'react'
import { Link } from 'react-router-dom'
import service from '../Images/zkservice.jpg'
import worship from '../Images/worship2.jpg'
import kids from '../Images/kids.jpg'
import youth from '../Images/youth1.jpg'
import './Events.css'

const gatherings = [
  {
    title: 'Worship together',
    category: 'Worship',
    description: 'Gather as a church family for music, praise and encouragement.',
    image: worship,
    alt: 'The church congregation gathered for worship',
  },
  {
    title: 'Growing together',
    category: 'Youth',
    description: 'Young people spending time together and growing in faith.',
    image: youth,
    alt: 'Young people gathered together at church',
  },
  {
    title: 'A place for every age',
    category: 'Kids',
    description: 'Children sharing time together as part of the church community.',
    image: kids,
    alt: 'Children gathered together at church',
  },
]

const Events = () => {
  return (
    <main className="events-page">
      <section className="events-intro">
        <div className="events-intro-copy">
          <p className="events-eyebrow">Life together</p>
          <h1>Gather, celebrate, grow.</h1>
          <p>
            From shared worship to time spent together, discover a little of life
            at Zukolwakhe Church.
          </p>
          <Link className="events-button" to="/events/archive">
            Explore event highlights <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="events-intro-image">
          <img src={service} alt="Members of Zukolwakhe Church gathered for a service" />
        </div>
      </section>

      <section className="events-gatherings" aria-labelledby="events-gatherings-title">
        <header className="events-section-heading">
          <p className="events-eyebrow">A church family</p>
          <h2 id="events-gatherings-title">Moments that bring us together</h2>
          <p>Worship, fellowship and community are part of our life together.</p>
        </header>

        <div className="events-gatherings-grid">
          {gatherings.map(({ title, category, description, image, alt }) => (
            <article className="events-gathering-card" key={title}>
              <img src={image} alt={alt} loading="lazy" />
              <div className="events-gathering-copy">
                <p className="events-gathering-category">{category}</p>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="events-archive-link">
          <Link className="events-button events-button-outline" to="/events/archive">
            See event highlights <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Events
