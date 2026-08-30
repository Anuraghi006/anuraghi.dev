import React from 'react'
import { Container, Row, Col, Nav, Card } from 'react-bootstrap'
import { FaGithub, FaLinkedin, FaEnvelope, FaReddit } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="mt-5">
      <Card className="border-0 bg-dark text-light rounded-0 pt-4 pb-3">
        <Container>
          <Row className="align-items-center gy-4">
            {/* Brand / Title */}
            <Col md={4} className="text-center text-md-start">
              <h5 className="fw-bold text-primary mb-1">Anuraghi<span className="text-light">.dev</span></h5>
              <small className="text-secondary">Full-Stack MERN Developer</small>
            </Col>

            {/* Quick Navigation Links */}
            <Col md={4} className="text-center">
              <Nav className="justify-content-center gap-2">
                <Nav.Link href="#about" className="text-light px-2 py-1">About</Nav.Link>
                <Nav.Link href="#skills" className="text-light px-2 py-1">Skills</Nav.Link>
                <Nav.Link href="#projects" className="text-light px-2 py-1">Projects</Nav.Link>
                <Nav.Link href="#education" className="text-light px-2 py-1">Education</Nav.Link>
                <Nav.Link href="#contact" className="text-light px-2 py-1">Contact</Nav.Link>
              </Nav>
            </Col>

            {/* Social Icons */}
            <Col md={4} className="text-center text-md-end">
              <div className="d-flex justify-content-center justify-content-md-end gap-3 fs-4">
                <a 
                  href="https://github.com/Anuraghi006" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-light text-decoration-none"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>
                <a 
                  href="https://www.linkedin.com/in/anuraghi-k-v-613219352/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-light text-decoration-none"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>
                <a 
                  href="mailto:anuraghiiiii@gmail.com" 
                  className="text-light text-decoration-none"
                  aria-label="Gmail"
                >
                  <FaEnvelope />
                </a>
                <a 
                  href="https://www.reddit.com/user/Sufficient-Tap7177/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-light text-decoration-none"
                  aria-label="Reddit"
                >
                  <FaReddit />
                </a>
              </div>
            </Col>
          </Row>

          <hr className="my-4 border-secondary" />

          {/* Copyright Notice */}
          <Row>
            <Col className="text-center">
              <small className="text-secondary">
                © {new Date().getFullYear()} Anuraghi. All Rights Reserved.
              </small>
            </Col>
          </Row>
        </Container>
      </Card>
    </footer>
  )
}