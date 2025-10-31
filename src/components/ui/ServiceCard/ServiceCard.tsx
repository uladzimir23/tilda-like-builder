// src/components/UI/ServiceCard/ServiceCard.tsx
import React, { useEffect, useRef } from 'react';
import AnimatedGradient from '../AnimatedGradient/AnimatedGradient';
import ServiceSectionButtonFlipped from '../Buttons/service-section-button_flipped/service-section-button_flipped';
import { 
  ServiceCardAnimationRefs, 
  initializeAnimations, 
  activateCard, 
  deactivateCard 
} from './serviceCardAnimations';
import { ServiceCardProps } from './types';
import './ServiceCard.scss';

const ServiceCard: React.FC<ServiceCardProps> = ({ 
  title = "Product Development",
  description = "Design and build scalable digital products with reliable architecture and seamless integrations that support long-term growth and excellent user experience.",
  tags = ["Frontend/backend", "Mobile and web app dev", "Integrations with CRM", "MVP platforms"],
  link = "https://sync-agency.com/product-development",
  gradientProps = {}
}) => {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const gradientContainerRef = useRef<HTMLDivElement>(null);
  const blurLayerRef = useRef<HTMLDivElement>(null);
  const serviceNameRef = useRef<HTMLDivElement>(null);
  const nameTextRef = useRef<HTMLDivElement>(null);
  const serviceNameSvgRef = useRef<HTMLDivElement>(null);
  const contentWrapperRef = useRef<HTMLDivElement>(null);
  const serviceAboutRef = useRef<HTMLDivElement>(null);
  const aboutTextRef = useRef<HTMLDivElement>(null);
  const serviceNameSubRef = useRef<HTMLDivElement>(null);

  const animationRefs = useRef<ServiceCardAnimationRefs>({});

  // Собираем все refs в один объект
  useEffect(() => {
    animationRefs.current = {
      card: cardRef.current,
      gradientContainer: gradientContainerRef.current,
      serviceName: serviceNameRef.current,
      serviceNameSvg: serviceNameSvgRef.current,
      nameText: nameTextRef.current,
      aboutText: aboutTextRef.current,
      contentWrapper: contentWrapperRef.current,
      serviceAbout: serviceAboutRef.current,
      serviceNameSub: serviceNameSubRef.current,
      blurLayer: blurLayerRef.current,
      masterTimeline: null,
      cardAnimation: null
    };
  }, []);

  // Обновляем refs при каждом рендере
  useEffect(() => {
    animationRefs.current.card = cardRef.current;
    animationRefs.current.gradientContainer = gradientContainerRef.current;
    animationRefs.current.serviceName = serviceNameRef.current;
    animationRefs.current.serviceNameSvg = serviceNameSvgRef.current;
    animationRefs.current.nameText = nameTextRef.current;
    animationRefs.current.aboutText = aboutTextRef.current;
    animationRefs.current.contentWrapper = contentWrapperRef.current;
    animationRefs.current.serviceAbout = serviceAboutRef.current;
    animationRefs.current.serviceNameSub = serviceNameSubRef.current;
    animationRefs.current.blurLayer = blurLayerRef.current;
  });

  useEffect(() => {
    initializeAnimations(animationRefs.current);

    return () => {
      // Очистка анимаций при размонтировании
      if (animationRefs.current.masterTimeline) {
        animationRefs.current.masterTimeline.kill();
      }
      if (animationRefs.current.cardAnimation) {
        animationRefs.current.cardAnimation.kill();
      }
    };
  }, []);

  const handleMouseEnter = () => {
    activateCard(animationRefs.current);
  };

  const handleMouseLeave = () => {
    deactivateCard(animationRefs.current);
  };

  const handleTagClick = (e: React.MouseEvent, tag: string) => {
    e.stopPropagation();
    console.log('Tag clicked:', tag);
    // Здесь можно добавить дополнительную логику для тегов
  };

  // Дефолтные пропсы для градиента
  const defaultGradientProps = {
    size: '',
    gradientColors: ['hsl(350, 50%, 75%)', 'hsl(10, 40%, 70%)', 'hsl(30, 40%, 65%)', 'hsl(5, 40%, 70%)'],
    gradientSpeed: 25,
    hueSpeed: 80,
    morphSpeed: 18,
    particleCount: 15,
    enableBlendMode: false,
    enableFilters: true,
    ...gradientProps
  };

  return (
    <a 
      ref={cardRef}
      className="service-card"
      href={link}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Контейнер для анимированного градиента */}
      <div 
        className="service-card__gradient"
        ref={gradientContainerRef}
      >
        <AnimatedGradient {...defaultGradientProps} />
      </div>

      {/* Контент карточки */}
      <div className="service-card__content">
        <div className="blur-layer" ref={blurLayerRef}></div>
        
        <div className="content-main">
          {/* Заголовок сервиса */}
          <div className="service-name" ref={serviceNameRef}>
            <div className="service-title" ref={nameTextRef}>
              {title}
            </div>
            <div className="service-icon" ref={serviceNameSvgRef}>
              <svg viewBox="0 0 20 20" fill="#0c8ce9">
                <path d="M 6301.710540158969 4740.397146970761 C 6301.710540158974 4741.362683202647 6301.71054015897 4742.328219434533 6301.7105401589715 4743.293755666418 C 6297.165098129989 4743.293755666418 6292.619656100997 4743.29375566642 6288.074214072009 4743.293755666411 C 6289.022801028536 4744.179646970762 6289.506127115494 4744.71303827511 6290.574214072012 4746.431733927288 C 6291.315301028541 4747.6243426229385 6291.710540158977 4749.569723057725 6291.937801028537 4750.776633927288 C 6291.104467695206 4751.098478854823 6290.2711343618685 4751.42032378236 6289.437801028535 4751.742168709892 C 6288.831801028534 4750.21340566642 6288.566627115497 4748.362820883809 6286.48330102853 4745.707581753372 C 6285.157540158968 4744.017907840331 6283.528714072016 4743.5351687098955 6281.710540158966 4743.293755666415 C 6281.710540158969 4742.328219434534 6281.710540158971 4741.362683202647 6281.71054015897 4740.397146970767 C 6283.755953202449 4740.155799144675 6285.425953202448 4739.54708175337 6286.937801028536 4737.2591904490255 C 6288.449714072014 4734.971299144678 6289.059040158969 4732.9947774055445 6289.43780102853 4731.707386101201 C 6290.271134361867 4732.109697695405 6291.104467695207 4732.512009289603 6291.937801028533 4732.914320883805 C 6291.559040158973 4733.879820883806 6291.15721407201 4735.5179947968545 6290.346866245926 4737.017777405549 C 6289.536627115488 4738.517625231635 6288.680214072016 4739.67306001424 6288.074214072014 4740.397146970765 C 6292.619656100999 4740.397146970763 6297.165098129985 4740.397146970764 6301.710540158969 4740.397146970761Z"/>
              </svg>
            </div>
          </div>

          {/* Описание и теги */}
          <div className="content-wrapper" ref={contentWrapperRef}>
            {/* Основное описание */}
            <div className="service-about" ref={serviceAboutRef}>
              <div className="service-description" ref={aboutTextRef}>
                {description}
              </div>
            </div>

            {/* Теги (появляются при активации) с использованием ServiceSectionButtonFlipped */}
            <div className="service-name-sub" ref={serviceNameSubRef}>
              {tags.map((tag, index) => (
                <ServiceSectionButtonFlipped
                  key={index}
                  onClick={(e) => handleTagClick(e, tag)}
                >
                  {tag}
                </ServiceSectionButtonFlipped>
              ))}
            </div>
          </div>
        </div>
      </div>
    </a>
  );
};

export default ServiceCard;