import React from 'react'
import { Link } from 'react-router-dom'
import churchLeader from '../Images/lead.jpg'
import './Leaders.css'

const pastors = [
  { name: 'Pastor Vuyo Gcilishe', role: 'Senior Pastor', initials: 'VG' },
  { name: 'Pastor Stan Makwara', role: 'Associate Pastor', initials: 'SM' },
  { name: 'Pastor Nigel', role: 'Associate Pastor', initials: 'PN' },
]

const elders = [
  { name: 'Tata Dumani Domo', role: 'Elder', initials: 'DD' },
  { name: 'Tata Galili Mthinkhulu', role: 'Elder', initials: 'GM' },
  { name: 'Tata Phoko', role: 'Elder', initials: 'TP' },
]

const LeaderGroup = ({ id, title, description, leaders }) => (
  <section className="leaders-group" aria-labelledby={id}>
    <header className="leaders-group-header">
      <p className="leaders-eyebrow">Serving our church</p>
      <h2 id={id}>{title}</h2>
      <p>{description}</p>
    </header>
    <div className="leaders-grid">
      {leaders.map(({ name, role, initials }) => (
        <article className="leader-card" key={name}>
          <div className="leader-monogram" aria-hidden="true">{initials}</div>
          <p className="leader-role">{role}</p>
          <h3>{name}</h3>
        </article>
      ))}
    </div>
  </section>
)

const Leaders = () => {
  return (
    <main className="leaders-page">
      <section className="leaders-hero" aria-labelledby="leaders-title">
        <div className="leaders-hero-copy">
          <p className="leaders-eyebrow">Our leadership</p>
          <h1 id="leaders-title">People who serve our church</h1>
          <p>
            Meet the pastors and elders who help guide and care for the Zukolwakhe church community.
          </p>
        </div>
        <img src={churchLeader} alt="A pastor preaching to the church congregation" />
      </section>

      <LeaderGroup
        id="pastoral-team"
        title="Pastoral team"
        description="Our pastors serve the church and support its life and ministry."
        leaders={pastors}
      />
      <LeaderGroup
        id="church-elders"
        title="Church elders"
        description="Our elders help care for and serve the church community."
        leaders={elders}
      />

      <section className="leaders-contact">
        <div>
          <p className="leaders-eyebrow">Connect with us</p>
          <h2>We’re here to help.</h2>
          <p>Reach out to the church with a question or to get in touch with our team.</p>
        </div>
        <Link to="/contact" className="leaders-contact-link">Contact the church <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  )
}

export default Leaders
