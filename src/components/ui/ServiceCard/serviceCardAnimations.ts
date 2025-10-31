// src/components/UI/ServiceCard/serviceCardAnimations.ts
import { gsap } from 'gsap';

export interface ServiceCardAnimationRefs {
  card?: HTMLElement | null;
  gradientContainer?: HTMLElement | null;
  serviceName?: HTMLElement | null;
  serviceNameSvg?: HTMLElement | null;
  nameText?: HTMLElement | null;
  aboutText?: HTMLElement | null;
  contentWrapper?: HTMLElement | null;
  serviceAbout?: HTMLElement | null;
  serviceNameSub?: HTMLElement | null;
  blurLayer?: HTMLElement | null;
  masterTimeline?: gsap.core.Timeline | null;
  cardAnimation?: gsap.core.Timeline | null;
}

export const initializeAnimations = (refs: ServiceCardAnimationRefs) => {
  if (!refs.serviceNameSvg) return;

  // Инициализация состояний
  gsap.set(refs.serviceNameSvg, {
    opacity: 0,
    scale: 0,
    x: 0
  });
};

export const activateCard = (refs: ServiceCardAnimationRefs) => {
  const card = refs.card;
  if (!card || card.classList.contains('activated')) return;

  // Убиваем текущие анимации если есть
  if (refs.cardAnimation) refs.cardAnimation.kill();
  if (refs.masterTimeline) refs.masterTimeline.kill();
  
  // Создаем новую анимацию
  refs.masterTimeline = gsap.timeline();
  refs.cardAnimation = gsap.timeline();
  
  // Анимация названия сервиса
  if (refs.serviceName) {
    gsap.to(refs.serviceName, { y: 5, duration: 0.3 });
  }
  
  // Анимация SVG
  if (refs.serviceNameSvg) {
    refs.masterTimeline.to(refs.serviceNameSvg, {
      opacity: 1,
      scale: 1,
      x: -3,
      duration: 0.6,
      ease: "elastic.out(1, 0.5)",
    }, 0.1)
    .to(refs.serviceNameSvg, {
      x: 0,
      duration: 0.4,
      ease: "power2.out"
    }, 0.4);
  }

  // Основные анимации карточки
  if (card) {
    refs.cardAnimation.to(card, {
      borderRadius: 50,
      scale: 1,
      duration: 0.4,
      backgroundColor: '#F2FAFF',
      ease: "power2.out"
    }, 0);
  }

  // Анимация текста
  if(refs.nameText && refs.aboutText) {
    refs.cardAnimation.to([refs.nameText, refs.aboutText], {
      color: '#0C8CE9',
      duration: 0.3
    }, 0);
  }

  // Анимация элементов контента
  if(refs.contentWrapper && refs.serviceAbout && refs.serviceNameSub) {
    refs.cardAnimation.to(refs.serviceAbout, {
      y: '-150%',
      opacity: 1,
      duration: 0.2,
      ease: "power2.in"
    }, 0)
    .to(refs.serviceNameSub, {
      y: '0%',
      opacity: 1,
      duration: 0.2,
      ease: "power2.in"
    }, 0);
  }

  // Анимация градиента
  if(refs.gradientContainer) {
    refs.cardAnimation.to(refs.gradientContainer, {
      scale: 1.2,
      duration: 0.3,
      ease: "power2.in"
    }, 0);
  }

  if(refs.blurLayer) {
    refs.cardAnimation.to(refs.blurLayer, {
      opacity: 1,
      duration: 0.3
    }, 0);
  }

  card.classList.add('activated');
};

export const deactivateCard = (refs: ServiceCardAnimationRefs) => {
  const card = refs.card;
  if (!card || !card.classList.contains('activated')) return;
  
  // Убиваем текущие анимации если есть
  if (refs.cardAnimation) refs.cardAnimation.kill();
  if (refs.masterTimeline) refs.masterTimeline.kill();
  
  // Создаем новую анимацию
  refs.cardAnimation = gsap.timeline();
  
  // Возвращаем название сервиса
  if (refs.serviceName) {
    gsap.to(refs.serviceName, { y: 0, duration: 0.3 });
  }
  
  // Анимация SVG
  if (refs.serviceNameSvg) {
    gsap.to(refs.serviceNameSvg, {
      opacity: 0,
      scale: 0,
      x: 0,
      duration: 0.3,
      ease: "power2.in",
      overwrite: true
    });
  }
  
  // Возврат основных свойств карточки
  if (card) {
    refs.cardAnimation.to(card, {
      borderRadius: 25,
      scale: 1,
      backgroundColor: '#F9F8FD',
      duration: 0.4
    }, 0);
  }

  // Возврат текста
  if(refs.nameText && refs.aboutText) {
    refs.cardAnimation.to([refs.nameText, refs.aboutText], {
      color: '#333',
      duration: 0.2
    }, 0);
  }

  // Возврат элементов контента
  if(refs.contentWrapper && refs.serviceAbout && refs.serviceNameSub) {
    refs.cardAnimation.to(refs.serviceAbout, {
      y: '0%',
      opacity: 1,
      duration: 0.2,
      ease: "power2.out"
    }, 0)
    .to(refs.serviceNameSub, {
      y: '100%',
      opacity: 0,
      duration: 0.2,
      ease: "power2.out"
    }, 0);
  }

  // Возврат градиента
  if(refs.gradientContainer) {
    refs.cardAnimation.to(refs.gradientContainer, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.3,
      ease: "power2.in",
      overwrite: true
    }, 0);
  }

  if(refs.blurLayer) {
    refs.cardAnimation.to(refs.blurLayer, {
      opacity: 0,
      duration: 0.3
    }, 0);
  }

  card.classList.remove('activated');
};