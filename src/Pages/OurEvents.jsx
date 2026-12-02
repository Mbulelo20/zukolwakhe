import React from 'react'
import { Link } from 'react-router-dom'
import service from '../Images/zkservice.jpg'
import khanyisa1 from '../Images/khanyisa1.jpg'
import khanyisa2 from '../Images/khanyisa2.jpg'
import khanyisa3 from '../Images/Khanyisa3.jpeg'
import celebration2 from '../Images/celebration2.jpg'
import celebration6 from '../Images/celebratoin6.jpg'
import farewell1 from '../Images/bye1.jpg'
import farewell2 from '../Images/bye2.jpg'
import farewell3 from '../Images/bye3.jpg'
import farewell5 from '../Images/bye5.jpg'
import farewell6 from '../Images/bye6.jpg'
import celebrationVideo from '../video/celebration.mp4'
import './OurEvents.css'

const eventHighlights = [
  {
    title: "Celebrating Pastor and Mam' Gcilishe's work",
    date: '21 April 2022',
    dateTime: '2022-04-21',
    description: "A gathering to celebrate and give thanks for the work of Pastor and Mam' Gcilishe.",
    photos: [
      { src: celebration6, alt: "Pastor and Mam' Gcilishe at their celebration" },
      { src: celebration2, alt: 'Church members gathered to celebrate together' },
      { src: service, alt: 'The church community gathered for a service' },
    ],
    video: celebrationVideo,
  },
  {
    title: 'Fellowshipping with Khanyisa Community Church',
    date: '21 April 2022',
    dateTime: '2022-04-21',
    description: 'A joint service bringing the Zukolwakhe and Khanyisa church communities together.',
    photos: [
      { src: service, alt: 'Members of both church communities gathered for a joint service' },
      { src: khanyisa3, alt: 'Church members sharing a meal together' },
      { src: khanyisa2, alt: 'Church members gathered in fellowship' },
      { src: khanyisa1, alt: 'Members of the Khanyisa church community' },
    ],
  },
  {
    title: 'Farewell to Gabriel and Ingrid',
    date: '21 April 2022',
    dateTime: '2022-04-21',
    description: 'Wishing Gabriel, Ingrid and their children blessings and a safe journey as they resettle back home.',
    photos: [
      { src: farewell6, alt: 'Gabriel, Ingrid and their children' },
      { src: farewell2, alt: 'Church members gathered to share farewell wishes' },
      { src: farewell3, alt: 'Church members spending time together' },
      { src: farewell5, alt: 'Members of the church community at the farewell' },
      { src: farewell1, alt: 'Church members gathered in fellowship' },
    ],
  },
]

const OurEvents = () => {
  return (
    <main className="event-archive">
      <header className="event-archive-header">
        <p className="event-archive-eyebrow">Memories and milestones</p>
        <h1>Life together, through the years</h1>
        <p>Celebrations, shared worship and moments of fellowship from our church community.</p>
      </header>

      <div className="event-archive-list">
        {eventHighlights.map(({ title, date, dateTime, description, photos, video }, index) => (
          <article className="event-story" key={title}>
            <header className="event-story-header">
              <span className="event-story-number">0{index + 1}</span>
              <div>
                <p className="event-story-eyebrow">Church highlight</p>
                <h2>{title}</h2>
                <time dateTime={dateTime}>{date}</time>
              </div>
            </header>

            <p className="event-story-description">{description}</p>

            <div className="event-story-gallery">
              {photos.map(({ src, alt }) => (
                <img src={src} alt={alt} loading="lazy" key={src} />
              ))}
              {video && (
                <video controls preload="metadata" poster={celebration6}>
                  <source src={video} type="video/mp4" />
                  Your browser does not support HTML video.
                </video>
              )}
            </div>
          </article>
        ))}
      </div>

      <section className="event-archive-upcoming" aria-labelledby="event-upcoming-title">
        <div>
          <p className="event-archive-eyebrow">Looking ahead</p>
          <h2 id="event-upcoming-title">No upcoming events for now</h2>
          <p>Please check back for future gatherings and announcements.</p>
        </div>
        <Link className="event-archive-contact" to="/contact">Contact us</Link>
      </section>
    </main>
  )
}

export default OurEvents
