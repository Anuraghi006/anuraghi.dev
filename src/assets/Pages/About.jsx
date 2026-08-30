import React from 'react'
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function About() {
  return (
    <Container id="about" className="py-5">
      <Row className="align-items-center g-4">
        {/* Left Column: Quick Highlights Card */}
        <Col lg={5}>
          <Card className="border-0 shadow-lg p-3 bg-dark text-white rounded-4">
            <Card.Body>
              <Card.Title as="h2" className="fw-bold mb-3">
                Driven by Passion, Focused on Code.
              </Card.Title>
              <Card.Text className="text-light-50">
                Computer Science graduate and aspiring Full Stack Developer dedicated to crafting modern, responsive, and user-friendly web solutions.
              </Card.Text>

              <Row className="mt-4 text-center g-2">
                <Col xs={4}>
                  <div className="p-2 border border-secondary rounded-3 bg-opacity-10 bg-light">
                    <h4 className="fw-bold text-primary mb-0">CS</h4>
                    <small className="text-secondary">Graduate</small>
                  </div>
                </Col>
                <Col xs={4}>
                  <div className="p-2 border border-secondary rounded-3 bg-opacity-10 bg-light">
                    <h4 className="fw-bold text-success mb-0">MERN</h4>
                    <small className="text-secondary">Focus</small>
                  </div>
                </Col>
                <Col xs={4}>
                  <div className="p-2 border border-secondary rounded-3 bg-opacity-10 bg-light">
                    <h4 className="fw-bold text-warning mb-0">100%</h4>
                    <small className="text-secondary">Dedication</small>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>

        {/* Right Column: Detailed Narrative & Skills */}
        <Col lg={7}>
          <div className="ps-lg-3">
            <h3 className="fw-bold mb-3 text-primary">Building Modern & Scalable Web Solutions</h3>
            
            <p className="text-secondary">
              Hi, I'm <strong>Anuraghi</strong>, a Computer Science graduate and aspiring Full Stack Developer with a strong passion for creating modern, responsive, and user-friendly web applications. I am currently focused on mastering the <strong>MERN Stack</strong> (MongoDB, Express.js, React, Node.js) to build efficient, scalable, and impactful digital products.
            </p>

            <p className="text-secondary">
              My journey started with core technologies like HTML, CSS, Bootstrap, Tailwind, and JavaScript. As I advanced, I became fascinated by how front-end interfaces and back-end systems seamlessly integrate. Today, I build dynamic React components, design RESTful APIs, manage databases, and utilize Git workflows to manage full-stack applications from concept to deployment.
            </p>

            {/* <div className="d-flex flex-wrap gap-2 my-3">
              <Badge bg="danger" className="px-3 py-2">HTML5 (98%)</Badge>
              <Badge bg="warning" text="dark" className="px-3 py-2">JavaScript (95%)</Badge>
              <Badge bg="info" text="dark" className="px-3 py-2">Tailwind CSS (95%)</Badge>
              <Badge style={{ backgroundColor: '#6f42c1' }} className="px-3 py-2">Bootstrap (95%)</Badge>
              <Badge bg="primary" className="px-3 py-2">CSS3 (90%)</Badge>
              <Badge bg="dark" className="px-3 py-2">Git & GitHub (85%)</Badge>
              <Badge bg="info" text="dark" className="px-3 py-2">React.js (30%)</Badge>
            </div> */}

            <Button 
              as={Link} 
              to="/contact" 
              variant="outline-primary" 
              className="mt-3 rounded-pill px-4 fw-semibold"
            >
              Let's Connect
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  )
}