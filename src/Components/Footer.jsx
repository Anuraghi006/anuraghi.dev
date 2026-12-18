import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { FaGithub, FaLinkedin, FaEnvelope, FaReddit } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-dark text-light mt-5 py-4 w-100">
      <Container>
        <Row className="align-items-center gy-3">
          {/* Brand / Title */}
          <Col md={4} className="text-center text-md-start">
            <h5 className="fw-bold text-primary mb-0">
              Anuraghi<span className="text-light">.dev</span>
            </h5>
            <small className="text-white-50">Full-Stack MERN Developer</small>
          </Col>

          {/* Router Links */}
          <Col md={4} className="text-center">
            <div className="d-flex justify-content-center gap-3">
              <Link to="/about" className="text-white-50 text-decoration-none px-1">About</Link>
              <Link to="/skills" className="text-white-50 text-decoration-none px-1">Skills</Link>
              <Link to="/projects" className="text-white-50 text-decoration-none px-1">Projects</Link>
              <Link to="/education" className="text-white-50 text-decoration-none px-1">Education</Link>
              <Link to="/contact" className="text-white-50 text-decoration-none px-1">Contact</Link>
            </div>
          </Col>

          {/* Social Icons */}
          <Col md={4} className="text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end gap-3 fs-5">
              <a 
                href="https://github.com/Anuraghi006" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white-50 text-decoration-none"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a 
                href="https://www.linkedin.com/in/anuraghi-k-v-613219352/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white-50 text-decoration-none"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a 
                href="mailto:anuraghiiiii@gmail.com" 
                className="text-white-50 text-decoration-none"
                aria-label="Gmail"
              >
                <FaEnvelope />
              </a>
              <a 
                href="https://www.reddit.com/user/Sufficient-Tap7177/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white-50 text-decoration-none"
                aria-label="Reddit"
              >
                <FaReddit />
              </a>
            </div>
          </Col>
        </Row>

        <hr className="my-3 border-secondary border-opacity-50" />

        {/* Copyright Notice */}
        <Row>
          <Col className="text-center">
            <small className="text-white-50">
              © {new Date().getFullYear()} Anuraghi. All Rights Reserved.
            </small>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}