import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="bg-dark text-white text-center text-lg-start position-relative overflow-hidden" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <Container className="position-relative z-index-1">
        <Row className="align-items-center">
          <Col lg={6} className="mb-5 mb-lg-0">
            <h1 className="display-3 fw-bold mb-4">
              Authentic <span className="text-warning">African</span> Flavors
            </h1>
            <p className="lead mb-4 text-light">
              Experience the true taste of tradition with ABULA-SPOT. We serve the finest dishes made from locally sourced ingredients, bringing the heart of Africa right to your table.
            </p>
            <div className="d-flex justify-content-center justify-content-lg-start gap-3">
              <Button as={Link} to="/menu" variant="warning" size="lg" className="fw-bold rounded-pill px-4 py-2">
                View Menu
              </Button>
              <Button as={Link} to="/about" variant="outline-light" size="lg" className="fw-bold rounded-pill px-4 py-2">
                Our Story
              </Button>
            </div>
          </Col>
          <Col lg={6} className="d-none d-lg-block">
            {/* Placeholder for a beautiful food image */}
            <div className="rounded-circle bg-warning opacity-75 mx-auto" style={{ width: '400px', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span className="fs-3 fw-bold text-dark">Delicious Food Image</span>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Hero;
