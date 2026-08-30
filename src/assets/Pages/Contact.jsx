import React from 'react'
import { Container, Row, Col, Form, Button, Card, Badge } from 'react-bootstrap'

export default function Contact() {
  return (
    <Container id="contact" className="py-5">
      <div className="text-center mb-5">
        <Badge bg="primary" className="px-3 py-2 mb-2 shadow-sm">Let's Connect</Badge>
        <h2 className="fw-bold display-6">Get In Touch</h2>
        <p className="text-muted">Have a project in mind or want to collaborate? Reach out!</p>
      </div>

      <Row className="justify-content-center">
        <Col lg={8}>
          <Card className="border-0 shadow-lg rounded-4 p-4 p-md-5 position-relative overflow-hidden">
            {/* Top accent gradient bar */}
            <div 
              className="position-absolute top-0 start-0 w-100" 
              style={{ height: '6px', background: 'linear-gradient(90deg, #0d6efd 0%, #0dcaf0 100%)' }}
            />

            <Card.Body className="p-0 pt-2">
              <Form>
                <Row className="g-4">
                  <Col md={6}>
                    <Form.Group controlId="formName">
                      <Form.Label className="fw-semibold text-dark small text-uppercase">Your Name</Form.Label>
                      <Form.Control 
                        type="text" 
                        placeholder="John Doe" 
                        className="py-3 px-3 rounded-3 border-light-subtle bg-light bg-opacity-50 focus-ring shadow-sm" 
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="formEmail">
                      <Form.Label className="fw-semibold text-dark small text-uppercase">Your Email</Form.Label>
                      <Form.Control 
                        type="email" 
                        placeholder="name@example.com" 
                        className="py-3 px-3 rounded-3 border-light-subtle bg-light bg-opacity-50 focus-ring shadow-sm" 
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group controlId="formSubject">
                      <Form.Label className="fw-semibold text-dark small text-uppercase">Subject</Form.Label>
                      <Form.Control 
                        type="text" 
                        placeholder="Project Inquiry" 
                        className="py-3 px-3 rounded-3 border-light-subtle bg-light bg-opacity-50 focus-ring shadow-sm" 
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group controlId="formMessage">
                      <Form.Label className="fw-semibold text-dark small text-uppercase">Message</Form.Label>
                      <Form.Control 
                        as="textarea" 
                        rows={5} 
                        placeholder="Tell me about your project..." 
                        className="p-3 rounded-3 border-light-subtle bg-light bg-opacity-50 focus-ring shadow-sm" 
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12} className="text-center mt-4">
                    <Button 
                      variant="primary" 
                      type="submit" 
                      size="lg" 
                      className="rounded-pill px-5 py-3 fw-bold shadow-lg text-white border-0"
                      style={{ background: 'linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%)' }}
                    >
                      Send Message
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}