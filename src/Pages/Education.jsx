import React from 'react'
import { Container, Row, Col, Card, Badge } from 'react-bootstrap'

export default function Education() {
  return (
    <Container id="education" className="py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold">Education & Qualifications</h2>
        <p className="text-muted">My educational background and learning achievements</p>
      </div>

      <Row className="justify-content-center">
        <Col md={8}>
          {/* Degree */}
          <Card className="border-0 shadow-lg mb-4 rounded-4 overflow-hidden">
            <Card.Header className="bg-primary text-white py-3 px-4 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0">B.Sc. Computer Science</h5>
              <Badge bg="light" text="primary" className="px-3 py-2 fs-6">Graduate</Badge>
            </Card.Header>
            <Card.Body className="p-4">
              <h5 className="text-primary fw-semibold mb-1">Mercy College, Palakkad</h5>
              <p className="text-muted small mb-3">Bachelor's Degree</p>
              <p className="text-secondary mb-0">
                Focused on core computer science fundamentals, software engineering, web application development, and database systems.
              </p>
            </Card.Body>
          </Card>

          {/* Higher Secondary */}
          <Card className="border-0 shadow-lg mb-4 rounded-4 overflow-hidden">
            <Card.Header className="bg-dark text-white py-3 px-4 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0">Class 12th (Higher Secondary)</h5>
              <Badge bg="secondary" className="px-3 py-2 fs-6">Completed</Badge>
            </Card.Header>
            <Card.Body className="p-4">
              <h5 className="text-dark fw-semibold mb-1">B.E.M. HSS, Palakkad</h5>
              <p className="text-muted small mb-3">Higher Secondary Education</p>
              <p className="text-secondary mb-0">
                Completed secondary education with a strong foundation in science and mathematics.
              </p>
            </Card.Body>
          </Card>

          {/* Full-Stack Specialization */}
          <Card className="border-0 shadow-lg rounded-4 overflow-hidden">
            <Card.Header className="bg-success text-white py-3 px-4 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0">MERN Stack Web Development</h5>
              <Badge bg="light" text="success" className="px-3 py-2 fs-6">Specialization</Badge>
            </Card.Header>
            <Card.Body className="p-4">
              <h5 className="text-success fw-semibold mb-1">Full-Stack Development Program</h5>
              <p className="text-muted small mb-3">Hands-on Training</p>
              <p className="text-secondary mb-0">
                Practical experience building full-stack applications with React, Node.js, Express, MongoDB, and modern CSS frameworks like Tailwind and Bootstrap.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}