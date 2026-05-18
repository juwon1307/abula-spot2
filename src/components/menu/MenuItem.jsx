import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { FaPlus } from 'react-icons/fa';

const MenuItem = ({ item }) => {
  return (
    <Card className="h-100 shadow-sm border-0 rounded-4 overflow-hidden menu-item-card">
      <div className="position-relative">
        <Card.Img variant="top" src={item.image || 'https://via.placeholder.com/300x200'} alt={item.name} style={{ height: '200px', objectFit: 'cover' }} />
        {item.isPopular && (
          <Badge bg="warning" className="position-absolute top-0 end-0 m-3 px-3 py-2 rounded-pill">
            Popular
          </Badge>
        )}
      </div>
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="fw-bold mb-0">{item.name}</Card.Title>
          <span className="fw-bold text-success fs-5">${item.price.toFixed(2)}</span>
        </div>
        <Card.Text className="text-muted small flex-grow-1">
          {item.description}
        </Card.Text>
        <Button variant="outline-warning" className="w-100 fw-bold d-flex align-items-center justify-content-center mt-3 rounded-pill">
          <FaPlus className="me-2" /> Add to Cart
        </Button>
      </Card.Body>
    </Card>
  );
};

export default MenuItem;
