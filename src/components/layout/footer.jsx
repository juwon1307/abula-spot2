import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-5 mt-auto">
      <Container>
        <Row>
          <Col md={4} className="mb-4 mb-md-0">
            <h5 className="text-warning fw-bold mb-3">ABULA-SPOT</h5>
            <p className="small text-muted">
              Bringing authentic and delicious African cuisine to your doorstep. Taste the tradition, enjoy the flavor.
            </p>
          </Col>
          <Col md={4} className="mb-4 mb-md-0">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-muted text-decoration-none hover-warning">Home</a></li>
              <li><a href="/menu" className="text-muted text-decoration-none hover-warning">Menu</a></li>
              <li><a href="/about" className="text-muted text-decoration-none hover-warning">About Us</a></li>
              <li><a href="/contact" className="text-muted text-decoration-none hover-warning">Contact</a></li>
            </ul>
          </Col>
          <Col md={4}>
            <h5 className="fw-bold mb-3">Follow Us</h5>
            <div className="d-flex gap-3">
              <a href="#" className="text-light fs-4"><FaFacebook /></a>
              <a href="#" className="text-light fs-4"><FaTwitter /></a>
              <a href="#" className="text-light fs-4"><FaInstagram /></a>
            </div>
          </Col>
        </Row>
        <hr className="my-4 border-secondary" />
        <div className="text-center small text-muted">
          &copy; {new Date().getFullYear()} ABULA-SPOT. All rights reserved.
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
