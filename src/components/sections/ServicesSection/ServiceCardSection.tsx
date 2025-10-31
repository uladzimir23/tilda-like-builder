// src/components/sections/service-card-section/service-card-section.tsx
import React from 'react';
import ServiceCard from '../../ui/ServiceCard/ServiceCard';
import { ServiceCardProps } from '../../ui/ServiceCard/types';
import './ServiceCardSection.scss';

interface ServiceData extends Omit<ServiceCardProps, 'gradientProps'> {
  gradientProps: {
    gradientColors: string[];
    size: string | number;
  };
}

const ServiceCardSection: React.FC = () => {
  const servicesData: ServiceData[] = [
    {
      title: "Product Development",
      description: "Design and build scalable digital products with reliable architecture and seamless integrations that support long-term growth and excellent user experience.",
      tags: ["Frontend/backend", "Mobile and web app dev", "Integrations with CRM, ERP", "MVP platforms"],
      link: "https://sync-agency.com/product-development",
      gradientProps: {
        gradientColors: ['hsl(350, 50%, 75%)', 'hsl(10, 40%, 70%)', 'hsl(30, 40%, 65%)', 'hsl(5, 40%, 70%)'],
        size: 150
      }
    },
    {
      title: "Marketing Strategy",
      description: "Create multi-stage marketing funnels and drive measurable business growth through conversion-driven, data-powered, and insight-led performance campaigns.",
      tags: ["Media buying", "Multi-layered ad funnels", "PGo-to-market strategies", "Email marketing"],
      link: "https://sync-agency.com/ui-ux-design",
      gradientProps: {
        gradientColors: ['hsl(220, 50%, 75%)', 'hsl(260, 40%, 70%)', 'hsl(280, 40%, 65%)', 'hsl(240, 40%, 70%)'],
        size: 150
      }
    },
    {
      title: "Branding & Identity",
      description: "Build strong, strategic brand systems with expressive identity, naming, tone of voice, and visual language to amplify positioning and ensure recognition.",
      tags: ["Naming/logo/visual identity", "UI/UX design", "Brand systems", "Creative packaging"],
      link: "https://sync-agency.com/digital-marketing",
      gradientProps: {
        gradientColors: ['hsl(120, 50%, 75%)', 'hsl(90, 40%, 70%)', 'hsl(60, 40%, 65%)', 'hsl(150, 40%, 70%)'],
        size: 150
      }
    },
    {
      title: "Automation & Infrastructure",
      description: "Automate operations, connect internal and external systems, and streamline processes through custom logic, APIs, and scenario-based automation layers.",
      tags: ["CRM/forms/webhooks", "Trigger systems", "System integration", "No-code/low-code"],
      link: "https://sync-agency.com/cloud-solutions",
      gradientProps: {
        gradientColors: ['hsl(0, 50%, 75%)', 'hsl(30, 40%, 70%)', 'hsl(60, 40%, 65%)', 'hsl(15, 40%, 70%)'],
        size: 150
      }
    },
    {
      title: "Analytics & Optimization",
      description: "Collect, analyze, and act on data across all stages of the funnel to ensure continuous performance improvement, optimization, and real-time decision-making.",
      tags: ["End-to-end analytics", "Real-time-reporting", "Event tracking", "A/B testing / CRO"],
      link: "https://sync-agency.com/data-analytics",
      gradientProps: {
        gradientColors: ['hsl(280, 50%, 75%)', 'hsl(320, 40%, 70%)', 'hsl(340, 40%, 65%)', 'hsl(300, 40%, 70%)'],
        size: 140
      }
    }
  ];

  return (
    <section className="service-card-section">
      <div className="service-card-section__container">
        
        <div className="service-card-section__grid">
          {servicesData.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              tags={service.tags}
              link={service.link}
              gradientProps={service.gradientProps}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCardSection;