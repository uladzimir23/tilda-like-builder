// src/pages/Examples/Examples.tsx
import React from 'react';
import { HeroSection } from '../../components/sections/HeroSection/HeroSection';
import './Examples.scss';
import  ServiceCardSection  from '../../components/sections/ServicesSection/ServiceCardSection'

const Examples: React.FC = () => {
  return (
    <div className="examples-page">

        <HeroSection />
        <ServiceCardSection />

    </div>
  );
};

export default Examples;