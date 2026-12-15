export type DisciplineId =
  | 'box'
  | 'tecnica'
  | 'ninos'
  | 'funcional'
  | 'sparring'
  | 'personalizadas';

export interface Discipline {
  id: DisciplineId;
  name: string;
  shortTitle: string;
  description: string;
  audience: string;
  experience: string;
  coaches: string[];
  duration: string;
  accentBg: string;
  accentText: string;
  accentDot: string;
  image: string;
  imageAlt: string;
}

export interface ScheduleSlot {
  id: string;
  day: 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado';
  time: string;
  disciplineId: DisciplineId;
  disciplineName: string;
  coach: string;
  note: string;
}

export interface PlanItem {
  id: string;
  name: string;
  duration: string;
  price: string;
  monthlyEquivalent: string;
  recommended?: boolean;
  summary: string;
  includes: string[];
  ctaLabel: string;
  paymentNote: string;
}

export interface CoachProfile {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  credentials: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  tenure: string;
  ageGroup: string;
  profile: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BXO_CONTACT = {
  brandName: 'BXO Boxing',
  address: 'San Lucas 230, Lo Barnechea',
  sector: 'Sector La Dehesa, Santiago',
  parking: 'Estacionamiento disponible en el lugar para alumnos y visitas.',
  phoneDisplay: '+56 9 6467 8701',
  whatsappUrl:
    'https://wa.me/56964678701?text=Hola%20BXO!%20Quiero%20agendar%20mi%20primera%20clase%20gratis%20y%20conocer%20el%20gimnasio.',
  email: 'info@bxoboxing.com',
  instagramHandle: '@bxoboxing',
  instagramUrl: 'https://www.instagram.com/bxoboxing/?hl=es',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=San+Lucas+230,+Lo+Barnechea,+Chile',
  googleReviewsUrl:
    'https://www.google.com/search?q=BXO+Boxing+San+Lucas+230+Lo+Barnechea+opiniones',
  boxmagicUrl: 'https://boxmagic.cl/',
  hours: [
    { days: 'Lunes a Viernes', hours: '07:00 – 21:00 hrs' },
    { days: 'Sábados', hours: '10:00 – 13:00 hrs' },
    { days: 'Domingos y festivos', hours: 'Cerrado' },
  ],
};

export const BXO_IMAGES = {
  hero: '/src/assets/images/hero_bxo_community_1797342636790.jpg',
  cristian: '/src/assets/images/cristian_founder_bxo_1797342636898.jpg',
  boxClass: '/src/assets/images/class_box_training_1797342637785.jpg',
  functional: '/src/assets/images/class_functional_weights_1797342637629.jpg',
  kidsSparring: '/src/assets/images/community_kids_sparring_1797342637506.jpg',
  coachesTeam: '/src/assets/images/coaches_team_bxo_1797342637869.jpg',
};

export const BXO_PILLARS = [
  {
    number: '01',
    title: 'Comunidad real',
    description:
      'No vienes solamente a entrenar una hora y salir. En BXO formas parte de un grupo donde te saludan por tu nombre y te alegras de encontrarte.',
  },
  {
    number: '02',
    title: 'Cercanía en el ring',
    description:
      'Los profesores te conocen, adaptan cada ejercicio a tu ritmo y Cristián está siempre presente acompañando el día a día del gimnasio.',
  },
  {
    number: '03',
    title: 'Diversión sin presión',
    description:
      'Entrenar puede ser exigente, pero también entretenido. Aquí se viene a liberar energía, reírse entre rounds y pasarlo bien.',
  },
  {
    number: '04',
    title: 'Un espacio para todos',
    description:
      'No importa tu edad, condición física ni experiencia. Puedes comenzar completamente desde cero y avanzar paso a paso.',
  },
  {
    number: '05',
    title: 'Desarrollo deportivo',
    description:
      'Aprende boxeo de verdad, perfecciona tu técnica, entrena funcional y complementa tu semana en nuestra zona libre de pesas.',
  },
];

export const DISCIPLINES: Discipline[] = [
  {
    id: 'box',
    name: 'Box',
    shortTitle: 'Boxeo grupal',
    description:
      'Entrenamiento dinámico que combina técnica de golpeo, coordinación, trabajo en saco, manoplas, resistencia y acondicionamiento físico en un ambiente grupal entretenido.',
    audience: 'Todos los niveles',
    experience: 'Sin experiencia previa',
    coaches: ['Alejandro', 'Vicente', 'Ranses', 'Richard'],
    duration: '60 min',
    accentBg: 'bg-amber-50 border-amber-200',
    accentText: 'text-amber-900',
    accentDot: 'bg-[#F4B400]',
    image: BXO_IMAGES.hero,
    imageAlt: 'Alumnos entrenando en clase grupal de Box en BXO',
  },
  {
    id: 'tecnica',
    name: 'Técnica de Box',
    shortTitle: 'Fundamentos',
    description:
      'Pensada para quienes quieren profundizar en los fundamentos del boxeo: guardia, juego de pies, desplazamientos, defensa y precisión en cada combinación.',
    audience: 'Todos los niveles',
    experience: 'Sin experiencia previa',
    coaches: ['Ranses'],
    duration: '60 min',
    accentBg: 'bg-sky-50 border-sky-200',
    accentText: 'text-sky-900',
    accentDot: 'bg-sky-600',
    image: BXO_IMAGES.boxClass,
    imageAlt: 'Profesor guiando técnica de manoplas en clase de Técnica de Box',
  },
  {
    id: 'ninos',
    name: 'Box Niños y Adolescentes',
    shortTitle: 'Niños y jóvenes',
    description:
      'Clases entretenidas y seguras adaptadas a su edad (8 a 17 años), enfocadas en desarrollar coordinación, disciplina positiva, respeto, confianza y actividad física sin contacto agresivo.',
    audience: 'Niños y adolescentes (8 a 17 años)',
    experience: 'Sin experiencia previa',
    coaches: ['Equipo BXO'],
    duration: '55 min',
    accentBg: 'bg-emerald-50 border-emerald-200',
    accentText: 'text-emerald-900',
    accentDot: 'bg-emerald-600',
    image: BXO_IMAGES.kidsSparring,
    imageAlt: 'Clase formativa de boxeo para niños y adolescentes en ambiente seguro',
  },
  {
    id: 'funcional',
    name: 'Entrenamiento Funcional',
    shortTitle: 'Fuerza y cardio',
    description:
      'Trabajo integral de fuerza, potencia, movilidad y resistencia cardiovascular. El complemento ideal para potenciar tu rendimiento en el boxeo o fortalecer tu cuerpo.',
    audience: 'Todos los niveles',
    experience: 'Sin experiencia previa',
    coaches: ['Vicente'],
    duration: '60 min',
    accentBg: 'bg-orange-50 border-orange-200',
    accentText: 'text-orange-900',
    accentDot: 'bg-orange-600',
    image: BXO_IMAGES.functional,
    imageAlt: 'Entrenamiento funcional con pesas rusas en BXO Lo Barnechea',
  },
  {
    id: 'sparring',
    name: 'Sparring Controlado',
    shortTitle: 'Práctica en ring',
    description:
      'Instancia de práctica supervisada paso a paso para alumnos que desean aplicar lo aprendido en movimiento real, cuidando siempre la seguridad según tu nivel y autorización del profesor.',
    audience: 'Alumnos con base técnica',
    experience: 'Nivel básico y autorización del profesor',
    coaches: ['Ranses', 'Richard'],
    duration: '60 min',
    accentBg: 'bg-rose-50 border-rose-200',
    accentText: 'text-rose-900',
    accentDot: 'bg-rose-600',
    image: BXO_IMAGES.kidsSparring,
    imageAlt: 'Práctica de sparring controlado supervisado por profesor BXO',
  },
  {
    id: 'personalizadas',
    name: 'Clases Personalizadas',
    shortTitle: 'Sesiones 1 a 1',
    description:
      'Entrenamientos individuales coordinados directamente con tu profesor para avanzar a tu propio ritmo, pulir técnica específica, ganar confianza o trabajar objetivos concretos.',
    audience: 'Todos (sujetas a un plan vigente)',
    experience: 'Sin experiencia previa',
    coaches: ['Cristián', 'Alejandro'],
    duration: '60 min',
    accentBg: 'bg-stone-100 border-stone-300',
    accentText: 'text-stone-900',
    accentDot: 'bg-[#141413]',
    image: BXO_IMAGES.cristian,
    imageAlt: 'Cristián Bruzzone junto al ring para clases personalizadas',
  },
];

export const WEEKLY_SCHEDULE: ScheduleSlot[] = [
  // Lunes
  { id: 'lun-0700', day: 'Lunes', time: '07:00', disciplineId: 'box', disciplineName: 'Box', coach: 'Alejandro', note: 'Inicio de día · Todos' },
  { id: 'lun-0800', day: 'Lunes', time: '08:00', disciplineId: 'box', disciplineName: 'Box', coach: 'Alejandro', note: 'Principiantes bienvenidos' },
  { id: 'lun-1730', day: 'Lunes', time: '17:30', disciplineId: 'ninos', disciplineName: 'Box Niños y Adolescentes', coach: 'Vicente', note: '8 a 17 años' },
  { id: 'lun-1830', day: 'Lunes', time: '18:30', disciplineId: 'box', disciplineName: 'Box', coach: 'Ranses', note: 'Todos los niveles' },
  { id: 'lun-1930', day: 'Lunes', time: '19:30', disciplineId: 'tecnica', disciplineName: 'Técnica de Box', coach: 'Ranses', note: 'Fundamentos y desplazamientos' },
  { id: 'lun-2000', day: 'Lunes', time: '20:00', disciplineId: 'box', disciplineName: 'Box', coach: 'Richard', note: 'Último bloque' },

  // Martes
  { id: 'mar-0700', day: 'Martes', time: '07:00', disciplineId: 'funcional', disciplineName: 'Entrenamiento Funcional', coach: 'Vicente', note: 'Fuerza y resistencia' },
  { id: 'mar-0800', day: 'Martes', time: '08:00', disciplineId: 'box', disciplineName: 'Box', coach: 'Alejandro', note: 'Todos los niveles' },
  { id: 'mar-1630', day: 'Martes', time: '16:30', disciplineId: 'ninos', disciplineName: 'Box Niños y Adolescentes', coach: 'Alejandro', note: '8 a 17 años' },
  { id: 'mar-1730', day: 'Martes', time: '17:30', disciplineId: 'funcional', disciplineName: 'Entrenamiento Funcional', coach: 'Vicente', note: 'Todos los niveles' },
  { id: 'mar-1830', day: 'Martes', time: '18:30', disciplineId: 'box', disciplineName: 'Box', coach: 'Richard', note: 'Principiantes bienvenidos' },
  { id: 'mar-1930', day: 'Martes', time: '19:30', disciplineId: 'sparring', disciplineName: 'Sparring Controlado', coach: 'Ranses', note: 'Nivel básico + autorización' },

  // Miércoles
  { id: 'mie-0700', day: 'Miércoles', time: '07:00', disciplineId: 'box', disciplineName: 'Box', coach: 'Alejandro', note: 'Todos los niveles' },
  { id: 'mie-0800', day: 'Miércoles', time: '08:00', disciplineId: 'box', disciplineName: 'Box', coach: 'Alejandro', note: 'Principiantes bienvenidos' },
  { id: 'mie-1730', day: 'Miércoles', time: '17:30', disciplineId: 'ninos', disciplineName: 'Box Niños y Adolescentes', coach: 'Vicente', note: '8 a 17 años' },
  { id: 'mie-1830', day: 'Miércoles', time: '18:30', disciplineId: 'box', disciplineName: 'Box', coach: 'Ranses', note: 'Todos los niveles' },
  { id: 'mie-1930', day: 'Miércoles', time: '19:30', disciplineId: 'tecnica', disciplineName: 'Técnica de Box', coach: 'Ranses', note: 'Fundamentos y manoplas' },
  { id: 'mie-2000', day: 'Miércoles', time: '20:00', disciplineId: 'box', disciplineName: 'Box', coach: 'Richard', note: 'Último bloque' },

  // Jueves
  { id: 'jue-0700', day: 'Jueves', time: '07:00', disciplineId: 'funcional', disciplineName: 'Entrenamiento Funcional', coach: 'Vicente', note: 'Fuerza y cardio' },
  { id: 'jue-0800', day: 'Jueves', time: '08:00', disciplineId: 'box', disciplineName: 'Box', coach: 'Alejandro', note: 'Todos los niveles' },
  { id: 'jue-1630', day: 'Jueves', time: '16:30', disciplineId: 'ninos', disciplineName: 'Box Niños y Adolescentes', coach: 'Alejandro', note: '8 a 17 años' },
  { id: 'jue-1730', day: 'Jueves', time: '17:30', disciplineId: 'funcional', disciplineName: 'Entrenamiento Funcional', coach: 'Vicente', note: 'Todos los niveles' },
  { id: 'jue-1830', day: 'Jueves', time: '18:30', disciplineId: 'box', disciplineName: 'Box', coach: 'Richard', note: 'Principiantes bienvenidos' },
  { id: 'jue-1930', day: 'Jueves', time: '19:30', disciplineId: 'sparring', disciplineName: 'Sparring Controlado', coach: 'Richard', note: 'Nivel básico + autorización' },

  // Viernes
  { id: 'vie-0700', day: 'Viernes', time: '07:00', disciplineId: 'box', disciplineName: 'Box', coach: 'Alejandro', note: 'Todos los niveles' },
  { id: 'vie-0800', day: 'Viernes', time: '08:00', disciplineId: 'box', disciplineName: 'Box', coach: 'Vicente', note: 'Principiantes bienvenidos' },
  { id: 'vie-1800', day: 'Viernes', time: '18:00', disciplineId: 'box', disciplineName: 'Box', coach: 'Ranses', note: 'Cierre de semana en grupo' },
  { id: 'vie-1900', day: 'Viernes', time: '19:00', disciplineId: 'funcional', disciplineName: 'Entrenamiento Funcional', coach: 'Vicente', note: 'Fuerza y acondicionamiento' },
  { id: 'vie-2000', day: 'Viernes', time: '20:00', disciplineId: 'personalizadas', disciplineName: 'Clases Personalizadas', coach: 'Cristián / Alejandro', note: 'Coordinación directa' },

  // Sábado
  { id: 'sab-1030', day: 'Sábado', time: '10:30', disciplineId: 'box', disciplineName: 'Box', coach: 'Richard', note: 'Clase comunidad sábado' },
  { id: 'sab-1130', day: 'Sábado', time: '11:30', disciplineId: 'sparring', disciplineName: 'Sparring Controlado', coach: 'Ranses', note: 'Práctica supervisada' },
  { id: 'sab-1200', day: 'Sábado', time: '12:00', disciplineId: 'personalizadas', disciplineName: 'Clases Personalizadas', coach: 'Cristián / Alejandro', note: 'Previa coordinación' },
];

export const PLANS: PlanItem[] = [
  {
    id: 'trimestral',
    name: 'Plan Trimestral',
    duration: '90 días de acceso',
    price: '$209.900',
    monthlyEquivalent: '$69.966 / mes aprox.',
    summary: 'Ideal para comenzar a entrenar, tomar el ritmo del boxeo y sentir la comunidad BXO sin amarras largas.',
    includes: [
      'Acceso libre a todas las clases grupales (Box, Técnica, Funcional, Sparring según nivel)',
      'Acceso libre a la sala de pesas y zona funcional en horario completo',
      'Sin matrícula ni cobros ocultos de inscripción',
      'Posibilidad de sumar Clases Personalizadas con Cristián o Alejandro',
    ],
    ctaLabel: 'Empezar 3 meses en BXO',
    paymentNote: 'Pago total o en cuotas sin interés según tu banco vía Webpay.',
  },
  {
    id: 'semestral',
    name: 'Plan Semestral',
    duration: '180 días de acceso',
    price: '$379.900',
    monthlyEquivalent: '$63.316 / mes aprox.',
    recommended: true,
    summary: 'Nuestro plan más elegido: el equilibrio perfecto para construir técnica real, mejorar tu condición física y disfrutar el proceso.',
    includes: [
      'Acceso libre e ilimitado a todas las clases grupales durante 6 meses',
      'Acceso libre a la sala de pesas y equipamiento funcional todo el día',
      'Sin matrícula ($0 de inscripción)',
      'Seguimiento cercano de tu evolución técnica con los profesores BXO',
      'Opción de contratar Clases Personalizadas 1 a 1 con tarifa preferente de alumno',
    ],
    ctaLabel: 'Empezar con el Semestral',
    paymentNote: 'Ahorras más de $39.900 frente a renovar trimestralmente.',
  },
  {
    id: 'anual',
    name: 'Plan Anual',
    duration: '365 días de acceso',
    price: '$669.900',
    monthlyEquivalent: '$55.825 / mes aprox.',
    summary: 'Para quienes ya hicieron de BXO parte de su rutina y buscan el mejor valor mensual durante todo el año.',
    includes: [
      'Acceso libre todo el año a clases de Box, Técnica, Funcional y Sparring',
      'Acceso libre diario a sala de pesas y zona de fuerza',
      'Sin matrícula ($0 de inscripción)',
      'Acompañamiento continuo y acceso a eventos especiales de la comunidad BXO',
    ],
    ctaLabel: 'Entrenar todo el año en BXO',
    paymentNote: 'El valor mensual más conveniente de toda la academia.',
  },
];

export const COACHES: CoachProfile[] = [
  {
    id: 'cristian',
    name: 'Cristián Bruzzone',
    role: 'Fundador y Head Coach',
    specialty: 'Clases Personalizadas · Dirección y Comunidad BXO',
    bio: 'Fundó BXO hace más de 20 años con una idea clara: sacar el boxeo del ambiente frío e intimidante y transformarlo en un lugar cercano donde todos puedan aprender y disfrutar. Siempre está en el gimnasio recibiendo a los alumnos.',
    credentials: 'Fundador BXO (desde 2005) · Entrenador de Boxeo y Acondicionamiento',
    image: BXO_IMAGES.cristian,
  },
  {
    id: 'alejandro',
    name: 'Alejandro',
    role: 'Profesor de Box y Personalizadas',
    specialty: 'Box Grupal · Box Niños · Clases Personalizadas',
    bio: 'Cercano, paciente y muy claro para enseñar desde el primer día. Si nunca te has puesto unos guantes, Alejandro logra que entiendas la base mientras te entretienes y sueltas el estrés.',
    credentials: 'Especialista en enseñanza inicial, coordinación y sesiones 1 a 1',
    image: BXO_IMAGES.coachesTeam,
  },
  {
    id: 'vicente',
    name: 'Vicente',
    role: 'Profesor de Box y Funcional',
    specialty: 'Entrenamiento Funcional · Box · Niños y Adolescentes',
    bio: 'Motor de energía positiva en el gimnasio. Combina preparación física inteligente con boxeo entretenido para que ganes fuerza, resistencia y confianza sin descuidar tu postura.',
    credentials: 'Preparación Física y Entrenamiento Funcional aplicado al Boxeo',
    image: BXO_IMAGES.functional,
  },
  {
    id: 'richard',
    name: 'Richard',
    role: 'Profesor de Box y Acondicionamiento',
    specialty: 'Box Grupal · Sparring Controlado',
    bio: 'Atento a cada detalle del grupo, Richard equilibra exigencia con humor y cercanía. Hace que cada round sea desafiante, seguro y motivante para principiantes y avanzados.',
    credentials: 'Entrenador de Boxeo Recreativo y Competitivo',
    image: BXO_IMAGES.hero,
  },
  {
    id: 'ranses',
    name: 'Ranses',
    role: 'Profesor de Técnica y Box',
    specialty: 'Técnica de Box · Box Grupal · Sparring Controlado',
    bio: 'Apasionado por los fundamentos limpios del boxeo: pies, distancia, guardia y combinaciones fluidas. Te corrige con calma y precisión para que disfrutes ver cómo mejora tu boxeo semana a semana.',
    credentials: 'Especialista en Técnica de Boxeo y Sparring Formativo',
    image: BXO_IMAGES.boxClass,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Camila Valdivieso',
    tenure: 'Alumna hace 8 meses',
    ageGroup: '32 años · Empezó desde cero',
    profile: 'Nunca había boxeado',
    quote:
      'Llegué nerviosa porque no tenía estado físico ni experiencia. Desde el primer día los profes me explicaron todo con paciencia y hoy no falto ni una semana; me desconecto, me río y salgo con energía.',
  },
  {
    id: 't2',
    name: 'Tomás Errázuriz',
    tenure: 'Alumno hace 4 años',
    ageGroup: '41 años · Alumno antiguo',
    profile: 'Comunidad y rutina',
    quote:
      'Lo que más me gusta de BXO es la gente. Entrenar acá es llegar a un grupo de amigos donde Cristián y los profes siempre te saludan, te exigen con buena onda y te hacen sentir en casa.',
  },
  {
    id: 't3',
    name: 'Francisca Matte',
    tenure: 'Alumna hace 1 año y medio',
    ageGroup: '28 años · Box y Funcional',
    profile: 'Deporte entretenido',
    quote:
      'Había dejado mil gimnasios porque me aburría en las máquinas. En BXO cada clase pasa volando entre el saco, las manoplas con Ranses y funcional con Vicente. Además poder complementar con pesas es un plus enorme.',
  },
  {
    id: 't4',
    name: 'Rodrigo y Mateo (13 años)',
    tenure: 'Familia BXO hace 2 años',
    ageGroup: 'Padre e hijo adolescente',
    profile: 'Box para niños y adultos',
    quote:
      'Mi hijo empezó en Box Adolescentes para hacer deporte y ganar confianza. Le gustó tanto el respeto y el ambiente sano del grupo que yo también terminé inscribiéndome en la clase de las 19:30.',
  },
  {
    id: 't5',
    name: 'Javier Silva',
    tenure: 'Alumno hace 3 años',
    ageGroup: '54 años · Técnica y Box',
    profile: 'Para todas las edades',
    quote:
      'Pensé que el boxeo era solo para veinteañeros o gente que quería pelear. En BXO adaptan todo a tu ritmo; mejoré mi resistencia, coordinación y encontré un espacio súper cercano en Lo Barnechea.',
  },
  {
    id: 't6',
    name: 'Valentina Pérez',
    tenure: 'Alumna hace 5 meses',
    ageGroup: '24 años · Empezó con clase gratis',
    profile: 'Primera clase gratis',
    quote:
      'Vine por la clase de prueba gratis sin siquiera tener guantes. Me prestaron todo, Alejandro me enseñó los golpes básicos paso a paso y terminé feliz contratando el plan semestral ese mismo día.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '¿Se necesita experiencia previa para entrenar?',
    answer:
      'Para nada. La gran mayoría de nuestros alumnos partió sin haber usado guantes nunca. En cada clase los profesores te explican desde cero la postura, la guardia y los golpes básicos.',
  },
  {
    id: 'faq-2',
    question: '¿Puedo empezar si nunca he practicado boxeo?',
    answer:
      '¡Sí! En BXO puedes comenzar desde cero el día que quieras. Los profesores te acompañan en tu proceso para que aprendas a tu ritmo, te sientas cómodo y lo pases bien desde la primera sesión.',
  },
  {
    id: 'faq-3',
    question: '¿Necesito tener mis propios guantes?',
    answer:
      'No para tu clase de prueba ni para partir. En el gimnasio tenemos guantes disponibles para prestarte durante tus primeras clases. Luego, si decides seguir entrenando con plan, te recomendamos tener tus propias vendas y guantes por higiene y comodidad.',
  },
  {
    id: 'faq-4',
    question: '¿Puedo ir si no tengo buena condición física?',
    answer:
      'Sí, absolutamente. El entrenamiento se adapta a tu nivel actual; tú regulas la intensidad y el descanso entre rounds. Con las semanas vas ganando aire, fuerza y coordinación sin darte cuenta.',
  },
  {
    id: 'faq-5',
    question: '¿Hay clases para mujeres y hombres?',
    answer:
      'Sí, todas nuestras clases son mixtas y pensadas para mujeres y hombres de distintas edades. Hoy nuestra comunidad es muy pareja y se entrena en un ambiente respetuoso y colaborativo.',
  },
  {
    id: 'faq-6',
    question: '¿Puedo entrenar si soy principiante?',
    answer:
      'Sí. Tanto las clases de Box como Técnica de Box y Entrenamiento Funcional están diseñadas para recibir principiantes todos los días. Nunca te vas a sentir fuera de lugar.',
  },
  {
    id: 'faq-7',
    question: '¿Puedo ir a una clase de prueba?',
    answer:
      '¡Claro! Tu primera clase de prueba en BXO es completamente gratis. Puedes agendarla directo desde esta página o por WhatsApp, y dura 60 minutos.',
  },
  {
    id: 'faq-8',
    question: '¿Qué edad debo tener para comenzar?',
    answer:
      'Contamos con clases de Box para Niños y Adolescentes desde los 8 hasta los 17 años. Desde los 16–18 años en adelante pueden integrarse a los horarios generales de adultos sin límite de edad.',
  },
  {
    id: 'faq-9',
    question: '¿Puedo entrenar en el sector de pesas sin tomar una clase?',
    answer:
      'Sí. Todos nuestros planes regulares (Trimestral, Semestral y Anual) incluyen acceso libre a la sala de pesas y zona funcional dentro del horario de funcionamiento del gimnasio (Lun–Vie 07:00–21:00 y Sáb 10:00–13:00).',
  },
  {
    id: 'faq-10',
    question: '¿Puedo contratar clases personalizadas?',
    answer:
      'Sí. Las Clases Personalizadas 1 a 1 se coordinan directamente con Cristián o Alejandro y están disponibles para alumnos que cuenten con un plan vigente en BXO.',
  },
  {
    id: 'faq-11',
    question: '¿Cómo funciona el sparring?',
    answer:
      'En BXO el sparring es siempre controlado, técnico y voluntario. No es obligatorio para entrenar con nosotros. Para participar necesitas manejar los fundamentos básicos y contar con la autorización previa del profesor a cargo.',
  },
  {
    id: 'faq-12',
    question: '¿Cómo puedo reservar o cancelar una clase?',
    answer:
      'Todas las reservas se realizan fácilmente desde la app de BoxMagic (o desde nuestro calendario conectado). Si no puedes asistir, solo debes cancelar tu reserva en BoxMagic con al menos 2 horas de anticipación para liberar el cupo a otro compañero.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    category: 'Clases grupales',
    title: 'Energía de las 19:30 en el saco',
    caption: 'Rondas en grupo con música, correcciones cercanas y cero ego.',
    image: BXO_IMAGES.hero,
  },
  {
    id: 'g2',
    category: 'Técnica y Profes',
    title: 'Manoplas con paciencia y detalle',
    caption: 'Aprender la base bien hecha hace que cada entrenamiento se disfrute el doble.',
    image: BXO_IMAGES.boxClass,
  },
  {
    id: 'g3',
    category: 'Funcional y Pesas',
    title: 'Zona funcional y libre de pesas',
    caption: 'Fuerza, kettlebells y acondicionamiento incluidos en todos los planes.',
    image: BXO_IMAGES.functional,
  },
  {
    id: 'g4',
    category: 'Niños y Sparring',
    title: 'Niños, adolescentes y sparring seguro',
    caption: 'Confianza, juego de pies y supervisión constante en el ring.',
    image: BXO_IMAGES.kidsSparring,
  },
  {
    id: 'g5',
    category: 'Comunidad y Eventos',
    title: 'Nuestro equipo de profes en San Lucas 230',
    caption: 'Cristián, Alejandro, Vicente, Richard y Ranses compartiendo antes de abrir la tarde.',
    image: BXO_IMAGES.coachesTeam,
  },
  {
    id: 'g6',
    category: 'Comunidad y Eventos',
    title: 'El ring donde todo empezó',
    caption: 'Más de 20 años construyendo comunidad deportiva en Lo Barnechea.',
    image: BXO_IMAGES.cristian,
  },
];

export const GOAL_SHORTCUTS: {
  id: string;
  label: string;
  detail: string;
  disciplineId: DisciplineId;
}[] = [
  {
    id: 'start',
    label: 'Quiero comenzar a hacer boxeo',
    detail: 'Parte desde cero con guantes prestados y profes cercanos.',
    disciplineId: 'box',
  },
  {
    id: 'tech',
    label: 'Quiero mejorar mi técnica',
    detail: 'Pule tu guardia, desplazamiento y combinaciones con Ranses.',
    disciplineId: 'tecnica',
  },
  {
    id: 'fitness',
    label: 'Quiero entrenar y mejorar mi condición física',
    detail: 'Combina boxeo con Entrenamiento Funcional y sala de pesas.',
    disciplineId: 'funcional',
  },
  {
    id: 'kids',
    label: 'Busco clases para mi hijo/a',
    detail: 'Box Niños y Adolescentes (8 a 17 años) seguro y formativo.',
    disciplineId: 'ninos',
  },
  {
    id: 'custom',
    label: 'Quiero entrenamientos personalizados',
    detail: 'Sesiones 1 a 1 con Cristián o Alejandro a tu propio ritmo.',
    disciplineId: 'personalizadas',
  },
];
