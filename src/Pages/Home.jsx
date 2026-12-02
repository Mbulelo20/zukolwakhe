import React from 'react'
import { Link } from 'react-router-dom'
import worship from '../Images/worship2.jpg'
import MissionStatement from './MissionStatement'
import Ministries from './Ministries'
import Form from '../Components/Form'
import './Home.css'

const Home = () => {
  return (
    <main className="home-page">
      <section className="home-hero">
        <img className="home-hero-image" src={worship} alt="The Zukolwakhe church community worshipping together" />
        <div className="home-hero-content">
          <p className="home-hero-eyebrow">A church family in Khayelitsha</p>
          <h1>Zukolwakhe Church</h1>
          <p className="home-hero-welcome">Welcome. Wamkelekile. Welkom.</p>
          <p className="home-hero-description">Growing together through the Gospel of Jesus.</p>
          <div className="home-hero-actions">
            <Link className="home-button home-button-primary" to="/zukolwakhe">Discover our church</Link>
            <Link className="home-button home-button-secondary" to="/events">What’s happening</Link>
          </div>
        </div>
        <a className="home-hero-scroll" href="#home-about" aria-label="Scroll to learn about our church">
          <span aria-hidden="true">↓</span>
        </a>
      </section>

      <section className="home-section home-mission" id="home-about">
        <MissionStatement />
      </section>
      <section className="home-section home-ministries">
        <Ministries />
      </section>
      <section className="home-events">
        <div className="home-events-panel">
          <div>
            <p className="home-events-eyebrow">Life together</p>
            <h2>There’s a place for you here.</h2>
            <p>Join us for worship, fellowship and time together as a church family.</p>
          </div>
          <Link className="home-button home-events-button" to="/events">Explore our events <span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <section className="home-contact" id="home-contact">
        <Form />
      </section>
    </main>
  )
}

export default Home
