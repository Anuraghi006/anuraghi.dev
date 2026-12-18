import React from 'react'
import { Container, Row, Col, Card, ProgressBar, Badge } from 'react-bootstrap'

export default function Skills() {
  return (
    <Container id="skills" className="py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold">Technical Skills</h2>
        <p className="text-muted">Core technologies and frameworks I work with</p>
      </div>

      <Row className="g-4">
        {/* HTML */}
        <Col md={6} lg={4}>
          <Card className="border-0 shadow-sm h-100 p-3 rounded-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="fw-bold fs-5 text-dark">HTML5</span>
                <Badge bg="danger">98%</Badge>
              </div>
              <Card.Text className="text-muted small mb-3">
                Structuring semantic, accessible web documents and clean DOM structures.
              </Card.Text>
              <ProgressBar now={98} variant="danger" animated style={{ height: '8px' }} />
            </Card.Body>
          </Card>
        </Col>

        {/* CSS */}
        <Col md={6} lg={4}>
          <Card className="border-0 shadow-sm h-100 p-3 rounded-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="fw-bold fs-5 text-dark">CSS3</span>
                <Badge bg="primary">90%</Badge>
              </div>
              <Card.Text className="text-muted small mb-3">
                Crafting custom styles, Flexbox, Grid, animations, and responsive web designs.
              </Card.Text>
              <ProgressBar now={90} variant="primary" animated style={{ height: '8px' }} />
            </Card.Body>
          </Card>
        </Col>

        {/* Bootstrap */}
        <Col md={6} lg={4}>
          <Card className="border-0 shadow-sm h-100 p-3 rounded-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="fw-bold fs-5 text-dark">Bootstrap</span>
                <Badge bg="purple" style={{ backgroundColor: '#6f42c1', color: '#fff' }}>95%</Badge>
              </div>
              <Card.Text className="text-muted small mb-3">
                Building mobile-first, responsive layouts quickly using modern UI utility classes.
              </Card.Text>
              <ProgressBar now={95} style={{ height: '8px' }}>
                <ProgressBar now={95} animated style={{ backgroundColor: '#6f42c1' }} />
              </ProgressBar>
            </Card.Body>
          </Card>
        </Col>

        {/* Tailwind CSS */}
        <Col md={6} lg={4}>
          <Card className="border-0 shadow-sm h-100 p-3 rounded-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="fw-bold fs-5 text-dark">Tailwind CSS</span>
                <Badge bg="info" text="dark">95%</Badge>
              </div>
              <Card.Text className="text-muted small mb-3">
                Designing highly customized user interfaces with utility-first CSS styling.
              </Card.Text>
              <ProgressBar now={95} variant="info" animated style={{ height: '8px' }} />
            </Card.Body>
          </Card>
        </Col>

        {/* Git */}
        <Col md={6} lg={4}>
          <Card className="border-0 shadow-sm h-100 p-3 rounded-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="fw-bold fs-5 text-dark">Git & GitHub</span>
                <Badge bg="dark">85%</Badge>
              </div>
              <Card.Text className="text-muted small mb-3">
                Managing version control, branching workflows, commits, and collaborative repositories.
              </Card.Text>
              <ProgressBar now={85} variant="dark" animated style={{ height: '8px' }} />
            </Card.Body>
          </Card>
        </Col>

        {/* JavaScript (ES6+) */}
        <Col md={6} lg={4}>
          <Card className="border-0 shadow-sm h-100 p-3 rounded-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="fw-bold fs-5 text-dark">JavaScript (ES6+)</span>
                <Badge bg="warning" text="dark">95%</Badge>
              </div>
              <Card.Text className="text-muted small mb-3">
                Writing clean asynchronous code, DOM manipulation, promises, and modern ES features.
              </Card.Text>
              <ProgressBar now={95} variant="warning" animated style={{ height: '8px' }} />
            </Card.Body>
          </Card>
        </Col>

        {/* React.js */}
        <Col md={6} lg={4}>
          <Card className="border-0 shadow-sm h-100 p-3 rounded-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="fw-bold fs-5 text-dark">React.js</span>
                <Badge bg="info" text="dark">80%</Badge>
              </div>
              <Card.Text className="text-muted small mb-3">
                Building interactive, component-based single-page applications and managing state.
              </Card.Text>
              <ProgressBar now={80} variant="info" animated style={{ height: '8px' }} />
            </Card.Body>
          </Card>
        </Col>

        {/* Redux / Redux Toolkit */}
        <Col md={6} lg={4}>
          <Card className="border-0 shadow-sm h-100 p-3 rounded-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="fw-bold fs-5 text-dark">Redux & Redux Toolkit</span>
                <Badge bg="secondary">50%</Badge>
              </div>
              <Card.Text className="text-muted small mb-3">
                Managing predictable global application state, slices, and async actions across React apps.
              </Card.Text>
              <ProgressBar now={50} variant="secondary" animated style={{ height: '8px' }} />
            </Card.Body>
          </Card>
        </Col>

        {/* MongoDB */}
        <Col md={6} lg={4}>
          <Card className="border-0 shadow-sm h-100 p-3 rounded-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="fw-bold fs-5 text-dark">MongoDB</span>
                <Badge bg="success">80%</Badge>
              </div>
              <Card.Text className="text-muted small mb-3">
                Designing document schemas, querying collections, and modeling data with Mongoose.
              </Card.Text>
              <ProgressBar now={95} variant="success" animated style={{ height: '8px' }} />
            </Card.Body>
          </Card>
        </Col>

        {/* Node.js */}
        <Col md={6} lg={4}>
          <Card className="border-0 shadow-sm h-100 p-3 rounded-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="fw-bold fs-5 text-dark">Node.js</span>
                <Badge bg="success">80%</Badge>
              </div>
              <Card.Text className="text-muted small mb-3">
                Building server-side JavaScript logic, REST APIs, and backend workflows.
              </Card.Text>
              <ProgressBar now={85} variant="success" animated style={{ height: '8px' }} />
            </Card.Body>
          </Card>
        </Col>

        {/* Next.js */}
        <Col md={6} lg={4}>
          <Card className="border-0 shadow-sm h-100 p-3 rounded-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="fw-bold fs-5 text-dark">Next.js</span>
                <Badge bg="dark">50%</Badge>
              </div>
              <Card.Text className="text-muted small mb-3">
                Developing full-stack React applications with App Router, API routes, and server rendering.
              </Card.Text>
              <ProgressBar now={50} variant="dark" animated style={{ height: '8px' }} />
            </Card.Body>
          </Card>
        </Col>

      </Row>
    </Container>
  )
}