import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import MenuList from '../components/menu/MenuList';

const MenuPage = () => {
  return (
    <MainLayout>
      <div className="bg-dark text-white py-4 text-center">
        <h1 className="display-4 fw-bold">Explore Our Menu</h1>
        <p className="lead">Authentic African cuisines crafted with love.</p>
      </div>
      <MenuList />
    </MainLayout>
  );
};

export default MenuPage;
