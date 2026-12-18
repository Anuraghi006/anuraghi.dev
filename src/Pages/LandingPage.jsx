import React from 'react'
import { Container, Row, Col, Button, Badge } from 'react-bootstrap'
import Image from 'react-bootstrap/Image'
import About from './About'
import Skills from './Skills'
import Projects from './Projects'
import Education from './Education'
import Contact from './Contact'

export default function LandingPage() {
  return (
    <>
      <section id="home" className="py-5 bg-light min-vh-100 d-flex align-items-center">
        <Container>
          <Row className="align-items-center g-5">
            <Col md={6}>
              <h3 className="text-secondary fw-light">Hello, I'm</h3>
              <h1 className="fw-bold display-3 text-primary">Anuraghi</h1>
              <h2 className="fw-semibold text-dark mb-4">MERN STACK DEVELOPER</h2>
              <p className="lead text-muted mb-4">
                I build modern, user-friendly web platforms designed to solve real-world problems through sleek UI and dependable functionality. Whether developing dynamic web applications, designing RESTful APIs, or integrating intelligent data-driven features, my goal is to create meaningful software that makes a difference.
              </p>
              <div className="d-flex gap-3">
                <Button variant="primary" size="lg" className="rounded-pill px-4 shadow" href="./projects">
                  View Projects
                </Button>
                <Button variant="outline-dark" size="lg" className="rounded-pill px-4" href="./contact">
                  Contact Me
                </Button>
              </div>
            </Col>

            <Col md={6} className="text-center">
              <Image 
                src="https://i.postimg.cc/d0H9f4sN/off.png" 
                roundedCircle
                alt="Anuraghi Profile" 
                className="img-fluid shadow-lg p-2 bg-white"
                style={{ maxWidth: '350px', width: '100%' }}
              />
            </Col>
          </Row>
        </Container>
      </section>
      {/* <About />
      <Skills />
      <Projects />
      <Education />
      <Contact /> */}
    </>
  )
}
