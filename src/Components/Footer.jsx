import React from 'react'
import { Link } from 'react-router-dom'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import './Footer.css'

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'About us', to: '/zukolwakhe' },
  { label: 'Ministries', to: '/ministries' },
  { label: 'Events', to: '/events' },
  { label: 'Mission', to: '/mission' },
]

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <Container>
          <Row className="site-footer-columns">
            <Col xs={12} md={4} className="site-footer-brand-column">
              <Link className="site-footer-brand" to="/">
                ZukoLwakhe<span aria-hidden="true">.</span>
              </Link>
              <p>Growing together through the Gospel of Jesus.</p>
            </Col>

            <Col xs={6} md={2}>
              <h2 className="site-footer-heading">Explore</h2>
              <nav aria-label="Footer navigation">
                <ul className="site-footer-links">
                  {footerLinks.map(({ label, to }) => (
                    <li key={to}><Link to={to}>{label}</Link></li>
                  ))}
                </ul>
              </nav>
            </Col>

            <Col xs={6} md={3}>
              <h2 className="site-footer-heading">Get in touch</h2>
              <ul className="site-footer-links">
                <li><a href="tel:+27214571322">+27 21 457 1322</a></li>
                <li><Link to="/contact">Contact form</Link></li>
              </ul>
            </Col>

            <Col xs={12} md={3} className="site-footer-location">
              <h2 className="site-footer-heading">Visit us</h2>
              <address>
                23 235 Anthon Fransch St<br />
                Mandela Park<br />
                Khayelitsha 7784
              </address>
            </Col>
          </Row>
        </Container>
      </div>

      <div className="site-footer-bottom">
        <Container>
          <p>© {new Date().getFullYear()} Zukolwakhe Church</p>
        </Container>
      </div>
    </footer>
  )
}

export default Footer
