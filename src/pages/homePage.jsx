import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import Hero from '../components/home/Hero';
import FeaturedItems from '../components/home/FeaturedItems';

const HomePage = () => {
  return (
    <MainLayout>
      <Hero />
      <FeaturedItems />
      {/* We can add a Testimonials or About preview section here later */}
    </MainLayout>
  );
};

export default HomePage;
