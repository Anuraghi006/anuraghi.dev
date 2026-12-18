import React from 'react'
import { Container, Row, Col, Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function About() {
  return (
    <Container
      id="about"
      className="py-5 d-flex align-items-center"
      style={{ minHeight: 'calc(100vh - 100px - 190px)' }}
    >
      <Row className="align-items-stretch g-4 w-100">

        {/* Left Column Container */}
        <Col lg={5} className="d-flex flex-column">
          <Card className="border-0 shadow-lg bg-dark text-white rounded-4 h-100 overflow-hidden">
            <Card.Body className="p-4 d-flex flex-column justify-content-between">
              <div>
                <Card.Title as="h2" className="fw-bold mb-3">
                  Driven by Passion, Focused on Code.
                </Card.Title>
                <Card.Text className="text-white-50">
                  Computer Science graduate and aspiring Full Stack Developer dedicated to crafting modern, responsive, and user-friendly web solutions.
                </Card.Text>
              </div>

              <Row className="mt-4 text-center g-2">
                <Col xs={4}>
                  <div className="p-2 border border-secondary border-opacity-25 rounded-3 bg-secondary bg-opacity-10">
                    <h4 className="fw-bold text-primary mb-0">CS</h4>
                    <small className="text-white-50">Graduate</small>
                  </div>
                </Col>
                <Col xs={4}>
                  <div className="p-2 border border-secondary border-opacity-25 rounded-3 bg-secondary bg-opacity-10">
                    <h4 className="fw-bold text-success mb-0">MERN</h4>
                    <small className="text-white-50">Focus</small>
                  </div>
                </Col>
                <Col xs={4}>
                  <div className="p-2 border border-secondary border-opacity-25 rounded-3 bg-secondary bg-opacity-10">
                    <h4 className="fw-bold text-warning mb-0">100%</h4>
                    <small className="text-white-50">Dedication</small>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>

        {/* Right Column Container */}
        <Col lg={7} className="d-flex flex-column justify-content-center">
          <div className="ps-lg-3 py-2">
            <h2 className="fw-bold mb-3 text-primary">
              Building Modern & Scalable Web Solutions
            </h2>

            <p className="text-secondary mb-3 fs-6">
              Hi, I'm <strong className="text-dark">Anuraghi</strong>, a Computer Science graduate and aspiring Full Stack Developer with a strong passion for creating modern, responsive, and user-friendly web applications. I am currently focused on mastering the <strong>MERN Stack</strong> (MongoDB, Express.js, React, Node.js) to build efficient, scalable, and impactful digital products.
            </p>

            <p className="text-secondary mb-4 fs-6">
              My journey started with core technologies like HTML, CSS, Bootstrap, Tailwind, and JavaScript. As I advanced, I became fascinated by how front-end interfaces and back-end systems seamlessly integrate. Today, I build dynamic React components, design RESTful APIs, manage databases, and utilize Git workflows to manage full-stack applications from concept to deployment.
            </p>

            <Button
              as={Link}
              to="/contact"
              variant="outline-primary"
              className="rounded-pill px-4 py-2 fw-semibold"
            >
              Let's Connect
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  )
}