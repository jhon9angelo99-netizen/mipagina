
import React from 'react';
import { Package, Testimonial, ProcessStep } from './types';

export const PACKAGES: Package[] = [
  {
    id: 'essential',
    name: 'Esencial',
    description: 'La esencia de su amor capturada con maestría técnica.',
    features: [
      'Cobertura de 6 horas continuas',
      'Un filmmaker principal',
      'Teaser de 1 minuto (Instagram/TikTok)',
      'Highlight Reel de 3-5 minutos',
      'Entrega digital en 4K'
    ],
    cta: 'Quiero cotizar Esencial'
  },
  {
    id: 'premium',
    name: 'Premium',
    description: 'Nuestra opción más equilibrada para no perder ningún detalle.',
    features: [
      'Cobertura completa (Preparativos hasta fiesta)',
      'Dos filmmakers (Multicámara)',
      'Video resumen de 8-12 minutos',
      'Video largo con ceremonia completa',
      'Tomas con Drone profesional'
    ],
    cta: 'Quiero cotizar Premium'
  },
  {
    id: 'cinematic',
    name: 'Cinemático',
    description: 'Una experiencia cinematográfica total para su legado familiar.',
    features: [
      'Cobertura extendida (Día previo + Boda)',
      'Tres filmmakers de alto nivel',
      'Documental de la boda (20-30 min)',
      'Same Day Edit (Video el mismo día)',
      'Box de madera con USB de colección'
    ],
    cta: 'Quiero cotizar Cinemático'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'María & Sebastián',
    date: 'Junio 2024',
    location: 'Valle Sagrado, Cusco',
    text: 'Volver a ver nuestro video de boda fue revivir cada lágrima y risa. Jhon no solo grabó imágenes, capturó el alma de nuestro día. Su discreción y profesionalismo en el Valle Sagrado fueron impecables.',
    image: 'https://picsum.photos/seed/wedding1/400/400'
  },
  {
    id: '2',
    name: 'Elena & Roberto',
    date: 'Agosto 2024',
    location: 'Catedral del Cusco',
    text: 'Buscábamos algo más que un video, queríamos una película. Jhon superó nuestras expectativas. La calidad cinematográfica y el manejo de la luz en la catedral hicieron que nuestro recuerdo sea eterno.',
    image: 'https://picsum.photos/seed/wedding2/400/400'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'La Entrevista',
    description: 'Nos reunimos para conocer su historia, sus gustos y el estilo que desean para su gran día.'
  },
  {
    number: '02',
    title: 'La Producción',
    description: 'El día de la boda, trabajamos con equipo profesional de alta gama sin interferir en su celebración.'
  },
  {
    number: '03',
    title: 'El Estreno',
    description: 'Post-producción cuidadosa con corrección de color y diseño sonoro de nivel cinematográfico.'
  }
];
