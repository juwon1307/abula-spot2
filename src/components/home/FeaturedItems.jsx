import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import MenuItem from '../menu/MenuItem';

const mockFeatured = [
  { id: 1, name: 'Amala & Ewedu', price: 15.0, description: 'Classic soft yam flour with ewedu soup and assorted meat.', isPopular: true },
  { id: 2, name: 'Jollof Rice', price: 12.5, description: 'Spicy Nigerian jollof rice served with fried plantains and chicken.', isPopular: true },
  { id: 3, name: 'Suya Spiced Chicken', price: 10.0, description: 'Grilled chicken marinated in traditional spicy suya pepper.', isPopular: true },
];

const FeaturedItems = () => {
  return (
    <section className="py-5 bg-light">
      <Container>
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <h2 className="fw-bold mb-0">Popular Dishes</h2>
            <div className="bg-warning mt-2" style={{ height: '4px', width: '60px' }}></div>
          </div>
          <Button as={Link} to="/menu" variant="outline-dark" className="fw-bold rounded-pill px-4 d-none d-md-block">
            See All Menu
          </Button>
        </div>
        <Row className="g-4">
          {mockFeatured.map((item) => (
            <Col key={item.id} xs={12} md={4}>
              <MenuItem item={item} />
            </Col>
          ))}
        </Row>
        <div className="text-center mt-4 d-block d-md-none">
          <Button as={Link} to="/menu" variant="outline-dark" className="fw-bold rounded-pill px-4 w-100">
            See All Menu
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default FeaturedItems;
