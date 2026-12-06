import { Flavor, Product, Testimonial, Benefit, FAQItem } from '../types';

export const flavors: Flavor[] = [
  {
    id: 'toronja-rosa',
    name: 'Toronja Rosa',
    color: '#FF7DAE',
    bgColor: 'rgba(255, 125, 174, 0.1)',
    glowClass: 'glow-pink',
    description: 'Una explosión cítrica de toronja rosa con un refrescante final de cítricos.',
    ingredients: ['L-Carnitina', 'Extracto de Toronja Rosa', 'Vitamina B6', 'Cítricos Naturales'],
  },
  {
    id: 'arandano',
    name: 'Arándano',
    color: '#3FA9FF',
    bgColor: 'rgba(63, 169, 255, 0.1)',
    glowClass: 'glow-blue',
    description: 'Notas ricas de arándano con una suave y refrescante experiencia de bayas.',
    ingredients: ['L-Carnitina', 'Extracto de Arándano', 'Vitamina C', 'Bayas Naturales'],
  },
  {
    id: 'maracuya',
    name: 'Maracuyá',
    color: '#FFD54A',
    bgColor: 'rgba(255, 213, 74, 0.1)',
    glowClass: 'glow-yellow',
    description: 'Maracuyá tropical con un giro exótico y energizante.',
    ingredients: ['L-Carnitina', 'Extracto de Maracuyá', 'Vitamina B12', 'Tropical Natural'],
  },
];

export const products: Product[] = [
  {
    id: 'pack-12',
    name: 'Pack x12',
    price: 35,
    image: '',
    flavor: 'toronja-rosa',
    quantity: 12,
  },
];

export const benefits: Benefit[] = [
  {
    id: 'fat-burn',
    title: 'Apoya la Quema de Grasa',
    description: 'La L-Carnitina transporta ácidos grasos a las mitocondrias para que tu cuerpo los use como energía.',
    icon: 'Flame',
  },
  {
    id: 'l-carnitine',
    title: '500mg L-Carnitina',
    description: 'Dosis efectiva en cada botella para apoyar tu metabolismo y rendimiento físico diario.',
    icon: 'Zap',
  },
  {
    id: 'low-calories',
    title: 'Solo 15 Calorías',
    description: 'Disfruta sin culpa en cualquier momento del día. Adelgaza sin sacrificar el sabor.',
    icon: 'Leaf',
  },
  {
    id: 'natural-flavors',
    title: 'Sabores 100% Naturales',
    description: 'Extractos reales de Toronja Rosa, Arándano y Maracuyá. Sin colorantes artificiales.',
    icon: 'Droplets',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sara Mendoza',
    role: 'Entrenadora Fitness, Lima',
    content: 'VILIGHT se ha convertido en mi bebida favorita antes de entrenar. El impulso de L-Carnitina es real, ¡y los sabores son increíbles!',
    rating: 5,
    avatar: 'SM',
  },
  {
    id: '2',
    name: 'Jaime Cruz',
    role: 'Corredor amateur, Lima',
    content: 'He probado varias bebidas funcionales y VILIGHT destaca por sabor y rendimiento. El de Arándano es mi favorito.',
    rating: 5,
    avatar: 'JC',
  },
  {
    id: '3',
    name: 'Emma Rodríguez',
    role: 'Instructora de Yoga, Lima',
    content: 'Bajas calorías, gran sabor, y el apoyo energético es perfecto para mi estilo de vida activo. ¡A mis clientes también les encanta!',
    rating: 5,
    avatar: 'ER',
  },
  {
    id: '4',
    name: 'David Paredes',
    role: 'Atleta de CrossFit, Lima',
    content: 'El sabor de Maracuyá es absolutamente increíble. Lo tomo durante mis sesiones de entrenamiento y siento la diferencia.',
    rating: 5,
    avatar: 'DP',
  },
  {
    id: '5',
    name: 'Lisa Torres',
    role: 'Nutricionista, Lima',
    content: 'Finalmente una bebida funcional que sabe bien Y tiene ingredientes respaldados por la ciencia. Altamente recomendada para mis clientes.',
    rating: 5,
    avatar: 'LT',
  },
  {
    id: '6',
    name: 'Miguel Bravo',
    role: 'Entrenador Personal, Lima',
    content: 'VILIGHT es un cambio de juego. Mis clientes la piden por nombre. La Toronja Rosa es refrescante y energizante.',
    rating: 5,
    avatar: 'MB',
  },
];

export const faqItems: FAQItem[] = [
  {
    id: '1',
    question: '¿Qué es VILIGHT con L-Carnitina?',
    answer: 'VILIGHT con L-Carnitina es una propuesta en bebida muy novedosa que te ayudará a estar en forma. Con el paso de los años el cuerpo produce menos L-Carnitina, por eso a medida que el tiempo transcurre resulta más complicado bajar de peso. La propuesta al consumir VILIGHT con L-Carnitina es reponer las cantidades que el organismo necesita para mantenerse y controlar el peso, y al combinarla con una rutina diaria de ejercicios y una dieta balanceada, es la clave para estar saludable y en forma.',
  },
  {
    id: '2',
    question: '¿Qué es la L-Carnitina y cómo funciona?',
    answer: 'La L-Carnitina es una sustancia natural producida por nuestro organismo, y su función principal es transformar la materia grasa en energía.\n\n• Ayuda a controlar el peso porque favorece la combustión de grasas y ayuda a que los ácidos grasos se eliminen más fácilmente.\n• Ayuda al mantenimiento del sistema circulatorio y del corazón, porque elimina colesterol y potencia el músculo cardiaco.\n• Reduce los niveles de colesterol malo (LDL) y aumenta el colesterol bueno (HDL).\n• Favorece la eliminación de los triglicéridos.\n• Trabaja sobre el tejido adiposo de la piel, por lo que es efectiva contra la celulitis.',
  },
  {
    id: '3',
    question: '¿Cuántas calorías tiene cada botella?',
    answer: 'Cada botella de VILIGHT contiene solo 15 calorías. Hemos formulado cuidadosamente nuestras bebidas para proporcionar máximo refresco y beneficios funcionales con un impacto calórico mínimo.',
  },
  {
    id: '4',
    question: '¿Los sabores son naturales?',
    answer: '¡Sí! Todos los sabores de VILIGHT están hechos con extractos y sabores naturales. Usamos extractos de frutas reales de Toronja Rosa, Arándano y Maracuyá para asegurar una experiencia de sabor auténtica.',
  },
  {
    id: '5',
    question: '¿Cuándo consumir VILIGHT con L-Carnitina?',
    answer: 'Al ser una sustancia natural de nuestro cuerpo, VILIGHT puede consumirse mientras se realiza ejercicio, en las comidas o en el momento que prefieras. Lo importante es combinarla con una dieta balanceada y actividad física normal.',
  },
  {
    id: '6',
    question: '¿Puedo comprar botellas individuales?',
    answer: 'Por ahora VILIGHT se vende únicamente en pack de 12 botellas a S/ 35. Así te asegura el mejor precio por botella.',
  },
  {
    id: '7',
    question: '¿Cómo es la entrega? ¿Tienen tienda física?',
    answer: 'No contamos con tienda física por el momento. Vendemos solo en línea: coordinamos tu pedido y hacemos envíos a todo el Perú, con entrega coordinada directamente por WhatsApp.',
  },
];
