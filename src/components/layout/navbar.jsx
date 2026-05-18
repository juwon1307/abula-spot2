import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Container, Nav, Navbar, Badge, Button } from 'react-bootstrap';
import { FaShoppingCart, FaUtensils } from 'react-icons/fa';

const NavigationBar = () => {
  const [cartCount, setCartCount] = useState(0);

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow-sm py-3">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 d-flex align-items-center">
          <FaUtensils className="me-2 text-warning" />
          <span className="text-white">ABULA</span>
          <span className="text-warning">-SPOT</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/" className="mx-2 fw-semibold text-white">Home</Nav.Link>
            <Nav.Link as={Link} to="/menu" className="mx-2 fw-semibold text-white">Menu</Nav.Link>
            <Nav.Link as={Link} to="/about" className="mx-2 fw-semibold text-white">About Us</Nav.Link>
            <Nav.Link as={Link} to="/contact" className="mx-2 fw-semibold text-white">Contact</Nav.Link>
            
            <Button variant="warning" className="ms-lg-3 mt-3 mt-lg-0 fw-bold rounded-pill px-4">
              Order Now
            </Button>

            <Nav.Link as={Link} to="/cart" className="position-relative ms-3 mt-3 mt-lg-0">
              <FaShoppingCart size={24} className="text-white" />
              <Badge 
                pill 
                bg="danger" 
                className="position-absolute top-0 start-100 translate-middle"
              >
                {cartCount}
              </Badge>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
