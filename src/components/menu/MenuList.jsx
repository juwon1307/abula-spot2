import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import MenuItem from './MenuItem';

// Mock data for now, later fetched from PHP API
const mockMenu = [
  { id: 1, name: 'Amala & Ewedu', price: 15.0, description: 'Classic soft yam flour with ewedu soup and assorted meat.', isPopular: true },
  { id: 2, name: 'Jollof Rice', price: 12.5, description: 'Spicy Nigerian jollof rice served with fried plantains and chicken.', isPopular: true },
  { id: 3, name: 'Pounded Yam & Egusi', price: 18.0, description: 'Smooth pounded yam served with rich egusi soup and fish.', isPopular: false },
  { id: 4, name: 'Suya Spiced Chicken', price: 10.0, description: 'Grilled chicken marinated in traditional spicy suya pepper.', isPopular: true },
];

const MenuList = () => {
  return (
    <Container className="py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold display-5">Our Menu</h2>
        <div className="mx-auto bg-warning mt-2 mb-3" style={{ height: '4px', width: '60px' }}></div>
        <p className="text-muted">Explore our authentic and delicious dishes.</p>
      </div>
      <Row className="g-4">
        {mockMenu.map((item) => (
          <Col key={item.id} xs={12} md={6} lg={3}>
            <MenuItem item={item} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default MenuList;
