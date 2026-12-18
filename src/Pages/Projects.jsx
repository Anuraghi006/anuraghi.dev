import React from 'react'
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap'

export default function Projects() {
  return (
    <Container id="projects" className="py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold">Featured Projects</h2>
        <p className="text-muted">A selection of my modern web applications and UI designs</p>
      </div>

      <Row className="g-4">
        {/* Project Card 1: Bank Web App */}
        <Col lg={6} md={6}>
          <Card className="h-100 border-0 shadow-lg rounded-4 overflow-hidden">
            <Card.Header className="bg-primary text-white py-4 text-center">
              <Card.Title as="h4" className="fw-bold mb-0">Bank Portal Application</Card.Title>
            </Card.Header>
            <Card.Body className="d-flex flex-column justify-content-between p-4">
              <div>
                <Card.Text className="text-secondary mb-4">
                  A responsive online banking portal web application built with clean UI design and interactive user features.
                </Card.Text>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  <Badge bg="light" text="primary" className="border px-2 py-1">React</Badge>
                  <Badge bg="light" text="primary" className="border px-2 py-1">JavaScript</Badge>
                  <Badge bg="light" text="primary" className="border px-2 py-1">Bootstrap</Badge>
                  <Badge bg="light" text="primary" className="border px-2 py-1">Netlify</Badge>
                </div>
              </div>
              <Button 
                href="https://abcdabcd-bank.netlify.app/" 
                target="_blank" 
                rel="noopener noreferrer" 
                variant="outline-primary" 
                className="w-100 rounded-pill fw-semibold"
              >
                View Live Demo
              </Button>
            </Card.Body>
          </Card>
        </Col>

        {/* Project Card 2: Delisher */}
        <Col lg={6} md={6}>
          <Card className="h-100 border-0 shadow-lg rounded-4 overflow-hidden">
            <Card.Header className="bg-success text-white py-4 text-center">
              <Card.Title as="h4" className="fw-bold mb-0">Delisher</Card.Title>
            </Card.Header>
            <Card.Body className="d-flex flex-column justify-content-between p-4">
              <div>
                <Card.Text className="text-secondary mb-4">
                  A food discovery and recipe platform offering a vibrant user experience and intuitive search and browsing interface.
                </Card.Text>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  <Badge bg="light" text="success" className="border px-2 py-1">React</Badge>
                  <Badge bg="light" text="success" className="border px-2 py-1">Tailwind / Bootstrap</Badge>
                  <Badge bg="light" text="success" className="border px-2 py-1">JavaScript</Badge>
                  <Badge bg="light" text="success" className="border px-2 py-1">Netlify</Badge>
                </div>
              </div>
              <Button 
                href="https://delisher.netlify.app/" 
                target="_blank" 
                rel="noopener noreferrer" 
                variant="outline-success" 
                className="w-100 rounded-pill fw-semibold"
              >
                View Live Demo
              </Button>
            </Card.Body>
          </Card>
        </Col>

        {/* Project Card 3: MYG Mock */}
        <Col lg={6} md={6}>
          <Card className="h-100 border-0 shadow-lg rounded-4 overflow-hidden">
            <Card.Header className="bg-warning text-dark py-4 text-center">
              <Card.Title as="h4" className="fw-bold mb-0">MYG Mock Portal</Card.Title>
            </Card.Header>
            <Card.Body className="d-flex flex-column justify-content-between p-4">
              <div>
                <Card.Text className="text-secondary mb-4">
                  A mock web platform clone engineered to replicate modern digital storefront layouts with responsive components.
                </Card.Text>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  <Badge bg="light" text="dark" className="border px-2 py-1">HTML5</Badge>
                  <Badge bg="light" text="dark" className="border px-2 py-1">CSS3</Badge>
                  <Badge bg="light" text="dark" className="border px-2 py-1">JavaScript</Badge>
                  <Badge bg="light" text="dark" className="border px-2 py-1">Netlify</Badge>
                </div>
              </div>
              <Button 
                href="https://myg-mock.netlify.app/" 
                target="_blank" 
                rel="noopener noreferrer" 
                variant="outline-warning" 
                className="w-100 rounded-pill fw-semibold text-dark"
              >
                View Live Demo
              </Button>
            </Card.Body>
          </Card>
        </Col>

        {/* Project Card 4: Atelier C */}
        <Col lg={6} md={6}>
          <Card className="h-100 border-0 shadow-lg rounded-4 overflow-hidden">
            <Card.Header className="bg-dark text-white py-4 text-center">
              <Card.Title as="h4" className="fw-bold mb-0">Atelier C</Card.Title>
            </Card.Header>
            <Card.Body className="d-flex flex-column justify-content-between p-4">
              <div>
                <Card.Text className="text-secondary mb-4">
                  A modern boutique digital web experience featuring custom visual layouts and smooth browser styling.
                </Card.Text>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  <Badge bg="light" text="dark" className="border px-2 py-1">HTML</Badge>
                  <Badge bg="light" text="dark" className="border px-2 py-1">CSS</Badge>
                  <Badge bg="light" text="dark" className="border px-2 py-1">GitHub Pages</Badge>
                </div>
              </div>
              <Button 
                href="https://anuraghi006.github.io/AtelierC/" 
                target="_blank" 
                rel="noopener noreferrer" 
                variant="outline-dark" 
                className="w-100 rounded-pill fw-semibold"
              >
                View Live Demo
              </Button>
            </Card.Body>
          </Card>
        </Col>

        {/* Project Card 5: Course Management System */}
        <Col lg={6} md={6}>
          <Card className="h-100 border-0 shadow-lg rounded-4 overflow-hidden">
            <Card.Header className="bg-info text-dark py-4 text-center">
              <Card.Title as="h4" className="fw-bold mb-0">Course Management System</Card.Title>
            </Card.Header>
            <Card.Body className="d-flex flex-column justify-content-between p-4">
              <div>
                <Card.Text className="text-secondary mb-4">
                  A web application for browsing, managing, and organizing courses with a responsive interface and smooth navigation.
                </Card.Text>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  <Badge bg="light" text="dark" className="border px-2 py-1">React</Badge>
                  <Badge bg="light" text="dark" className="border px-2 py-1">JavaScript</Badge>
                  <Badge bg="light" text="dark" className="border px-2 py-1">Bootstrap</Badge>
                  <Badge bg="light" text="dark" className="border px-2 py-1">Vercel</Badge>
                </div>
              </div>
              <Button 
                href="https://course-management-fe-blush.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer" 
                variant="outline-info" 
                className="w-100 rounded-pill fw-semibold text-dark"
              >
                View Live Demo
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}