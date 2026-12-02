import { Link, NavLink } from 'react-router-dom'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import './Nav.css'

const navigationLinks = [
  { label: 'Home', to: '/', end: true },
  { label: 'About', to: '/zukolwakhe' },
  { label: 'Ministries', to: '/ministries' },
  { label: 'Events', to: '/events' },
  { label: 'Mission', to: '/mission' },
]

function SiteNavigation() {
  return (
    <Navbar collapseOnSelect expand="lg" className="site-navbar" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="site-navbar-brand">
          ZukoLwakhe<span aria-hidden="true">.</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="site-navbar-links" aria-label="Toggle navigation" />
        <Navbar.Collapse id="site-navbar-links">
          <Nav className="site-navbar-links ms-auto">
            {navigationLinks.map(({ label, to, end }) => (
              <Nav.Link
                as={NavLink}
                to={to}
                end={end}
                key={to}
                className="site-navbar-link"
              >
                {label}
              </Nav.Link>
            ))}
            <Nav.Link as={NavLink} to="/contact" className="site-navbar-contact">
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default SiteNavigation
