import React from 'react'
import { Link } from 'react-router-dom'
import kids from '../Images/kids.jpg'
import worship from '../Images/worship2.jpg'
import youth from '../Images/youth1.jpg'
import leaders from '../Images/lead.jpg'
import './Ministries.css'

const ministries = [
  {
    title: 'Church Leadership',
    category: 'Lead and serve',
    description: 'Our leaders serve and guide the church with care and a shared commitment to the Gospel.',
    image: leaders,
    imageAlt: 'A church leader speaking to the congregation',
    link: '/leaders',
    linkText: 'Meet our leaders',
  },
  {
    title: 'Worship',
    category: 'Praise together',
    description: 'The worship ministry brings our church family together through music, praise and worship.',
    image: worship,
    imageAlt: 'The congregation gathered for worship',
    link: '/worship',
    linkText: 'Discover worship',
  },
  {
    title: 'Youth',
    category: 'Grow together',
    description: 'A welcoming place for young people to connect, grow in faith and encourage one another.',
    image: youth,
    imageAlt: 'Young people spending time together at church',
    link: '/contact',
    linkText: 'Get involved',
  },
  {
    title: 'Kids',
    category: 'Faith for every age',
    description: 'A caring community where children can learn about faith and build friendships.',
    image: kids,
    imageAlt: 'Children gathered together at church',
    link: '/contact',
    linkText: 'Get involved',
  },
]

const Ministries = () => {
  return (
    <section className="ministries-page" aria-labelledby="ministries-title">
      <div className="ministries-page-inner">
        <header className="ministries-page-header">
          <p className="ministries-eyebrow">Growing together</p>
          <h1 className="abt" id="ministries-title">Our Ministries</h1>
          <p className="ministries-intro">
            Find a place to belong, grow in faith and serve alongside our church family.
          </p>
        </header>

        <div className="ministries-grid">
          {ministries.map(({ title, category, description, image, imageAlt, link, linkText }, index) => (
            <article className="ministries-card" key={title}>
              <div className="ministries-card-image">
                <img src={image} alt={imageAlt} />
                <span className="ministries-card-number">0{index + 1}</span>
              </div>
              <div className="ministries-card-content">
                <p className="ministries-card-category">{category}</p>
                <h2>{title}</h2>
                <p className="ministries-card-description">{description}</p>
                <Link className="ministries-card-link" to={link}>
                  {linkText}<span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Ministries
