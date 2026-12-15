const es = {
  meta: {
    title: 'Laboratorio de Prototipos | UNET',
    description:
      'Diseño mecánico, electrónica, robótica y prototipado en la Universidad Nacional Experimental del Táchira. Servicios, proyectos conjuntos y semilleros de investigación en San Cristóbal, Venezuela.',
    notFoundTitle: 'Página no encontrada | Laboratorio de Prototipos',
  },
  header: {
    brand: 'Laboratorio de Prototipos',
    switchTo: 'English',
    switchLabel: 'Ver el sitio en inglés',
    menu: 'Menú',
    nav: 'Secciones',
    links: {
      investigacion: 'Investigación',
      proyectos: 'Proyectos',
      servicios: 'Servicios',
      alianzas: 'Alianzas',
      equipo: 'Equipo',
      unete: 'Únete',
      contacto: 'Contacto',
    },
  },
  hero: {
    eyebrow: 'Universidad Nacional Experimental del Táchira',
    title: 'Laboratorio de Prototipos',
    lead: 'Diseñamos, construimos y probamos prototipos mecánicos, electrónicos y robóticos con estudiantes, docentes e investigadores.',
    doors: {
      service: { title: 'Necesito un servicio', text: 'Diseño mecánico, automatización, robótica y mecanizado' },
      partner: { title: 'Quiero apoyar o colaborar', text: 'Proyectos conjuntos de investigación y desarrollo' },
    },
  },
  about: {
    title: 'Del aula al prototipo',
    paragraphs: [
      'En la formación universitaria y en el desarrollo tecnológico de la región suele haber una brecha entre los conceptos que se aprenden en el aula y los sistemas físicos que funcionan en un contexto real.',
      'El laboratorio ofrece un espacio donde estudiantes, docentes e investigadores diseñan, construyen, prueban y validan prototipos, y desarrollan proyectos de investigación y vinculación. Así se fortalecen las competencias prácticas de los futuros ingenieros y se generan soluciones útiles para la academia, la industria y la comunidad.',
    ],
    facts: [
      { value: '1995', label: 'año de creación, en San Cristóbal' },
      { value: '4', label: 'líneas de investigación' },
      { value: '4', label: 'proyectos en marcha' },
    ],
  },
  research: {
    title: 'Qué investigamos',
    related: 'Trabajos asociados',
    lines: [
      {
        title: 'Robótica',
        text: 'Diseño, integración mecatrónica, control y arquitecturas de software para robots móviles y manipuladores. El foco está en la robótica móvil de campo: robots que perciben el terreno con nubes de puntos 3D y visión artificial, y planifican cómo superar obstáculos.',
        items: ['Robot móvil Lázaro', 'Planificadores para navegar y superar obstáculos', 'Prototipos de robótica competitiva y educativa'],
      },
      {
        title: 'Biomecánica',
        text: 'Ingeniería mecánica, ergonomía y mecatrónica aplicadas al estudio del cuerpo humano y a dispositivos de asistencia física, en especial ayudas técnicas para personas con movilidad reducida.',
        items: ['Prótesis articuladas', 'Mecanismos de asistencia para trasladar pacientes', 'Ergonomía en el diseño de puestos de trabajo'],
      },
      {
        title: 'Diseño mecánico',
        text: 'La base de los desarrollos del laboratorio: síntesis cinemática, dimensionamiento de mecanismos, selección de elementos de máquinas y diseño para manufactura (CAD/CAM). Se optimizan la rigidez, el peso y el desempeño antes de fabricar en taller.',
        items: ['Estructuras y suspensión pasiva para rovers', 'Sistemas de transmisión y estructuras para máquinas y mecanismos'],
      },
      {
        title: 'Modelado y simulación',
        text: 'Validación virtual antes de construir. Con modelos matemáticos, elementos finitos (FEA) y simulación multicuerpo se predice cómo se comportará un sistema ante distintas cargas y terrenos.',
        items: ['Simulación multicuerpo de vehículos robóticos (MSC ADAMS)', 'Simuladores cinemáticos para robots skid-steer', 'Elementos finitos en biomecánica y estructuras'],
      },
    ],
  },
  projects: {
    title: 'Proyectos en marcha',
    lead: 'Los cuatro cuentan con financiamiento del Decanato de Investigación de la UNET.',
    items: [
      {
        period: '2016–2026',
        title: 'Mejoramiento de la navegabilidad de robots móviles sobre terrenos irregulares',
        text: 'Estrategias e indicadores para que un robot se desplace mejor por terrenos inclinados: suspensión, detección de obstáculos, fricción, riesgo de vuelco y consumo de energía.',
      },
      {
        period: '2023–2026',
        title: 'Arquitectura computacional basada en el paradigma de sistemas emergentes para sistemas de control distribuido',
        text: 'Una arquitectura de control distribuido y una metodología para desarrollar aplicaciones con ella, con casos de estudio en Industria 4.0 y ambientes inteligentes.',
      },
      {
        period: '2025–2026',
        title: 'Desarrollo de un kit de robótica educativa para su uso como recurso didáctico en educación media',
        text: 'Un kit para ensamblar cuatro robots diferentes, con sus piezas mecánicas, componentes electrónicos y prácticas educativas.',
      },
      {
        period: '2025–2026',
        title: 'Desarrollo del rover 4links-bogie para la exploración de terrenos irregulares',
        text: 'Un rover nuevo, desde las especificaciones técnicas hasta el análisis de su estabilidad, su tracción y su capacidad para superar obstáculos.',
      },
    ],
  },
  results: {
    title: 'Lo que hemos construido',
    paper: 'Leer el artículo',
    developments: {
      lazaro: { title: 'Robot Lázaro', text: 'Robot móvil con un brazo que hace contacto con el suelo para avanzar por terrenos irregulares.' },
      laquintasaura: { title: 'Animatrónico Laquintasaura', text: 'Diseño mecánico de un dinosaurio venezolano para exhibirlo en museos.' },
      arm: { title: 'Brazo robótico educativo', text: 'Brazo de cinco grados de libertad, con su masa optimizada, para la enseñanza.' },
      crane: { title: 'Monitorización de puentes grúa', text: 'Sistema que combina un LiDAR 3D y redes neuronales convolucionales.' },
    },
    publicationsTitle: 'Publicaciones recientes',
  },
  services: {
    title: 'Servicios',
    lead: 'Para empresas, instituciones y emprendedores que necesitan diseñar, automatizar o fabricar.',
    groups: [
      { title: 'Diseño mecánico', kind: 'Asesoría', items: ['Análisis de esfuerzos', 'Síntesis de mecanismos', 'Diseño de máquinas', 'Digitalización de planos'] },
      {
        title: 'Automatización',
        kind: 'Consultoría y desarrollo',
        items: ['PLC y sistemas SCADA', 'Diseño electrónico', 'Aplicaciones web', 'Control activo de vibraciones en estructuras flexibles'],
      },
      {
        title: 'Robótica',
        kind: 'Asesoría y desarrollo',
        items: ['Automatización con robots', 'Selección de robots industriales', 'Modelado de estructuras robóticas con elementos flexibles'],
      },
      { title: 'Mecanizado', kind: 'Taller', items: ['Torno', 'Fresadora', 'Cepilladora'] },
    ],
    cta: 'Pedir un servicio',
  },
  partners: {
    title: 'Apoya o investiga con nosotros',
    ways: [
      {
        title: 'Apoya un proyecto en marcha',
        text: '¿Te interesa financiar uno de nuestros proyectos o llevarlo a un caso real? Escríbenos y lo conversamos.',
      },
      {
        title: 'Propón un proyecto conjunto',
        text: 'Desarrollamos proyectos conjuntos de diseño mecánico, robótica y automatización con la academia, la industria y la comunidad.',
      },
    ],
    cta: 'Hablemos de un proyecto',
  },
  team: {
    title: 'Equipo',
    people: {
      jesus: {
        role: 'Responsable del laboratorio',
        bio: 'Ingeniero mecánico con maestría en ingeniería electrónica, ambas por la UNET, y doctorado en ingeniería mecatrónica por la Universidad de Málaga (España). Es profesor del núcleo de diseño mecánico, donde dicta Diseño Mecánico II e Introducción a la Robótica. Tiene 50 artículos publicados en revistas y memorias de congresos. Su investigación se centra en la robótica móvil, el diseño mecánico y, recientemente, la inteligencia artificial.',
      },
      franklyn: { role: 'Investigador' },
      marcel: { role: 'Investigador' },
      grecia: { role: 'Ingeniero técnico' },
      angel: {
        role: 'Investigador invitado',
        bio: 'Especialista en inteligencia artificial y robótica con experiencia en desarrollo de software, DevOps y liderazgo de producto. Diseña soluciones tecnológicas escalables que resuelven problemas reales de negocio, combinando arquitectura técnica y visión estratégica. Apasionado por la tecnología y el bienestar animal.',
        tags: ['IA', 'Robótica', 'Producto', 'DevOps', 'Desarrollador de software', 'Agentes', 'Tech Lead'],
      },
    },
  },
  join: {
    title: 'Únete',
    lead: 'Para estudiantes de la UNET con índice académico mayor que 6,0.',
    labels: { who: 'Quiénes', when: 'Plazo', how: 'Qué enviar' },
    openings: [
      {
        title: 'Proyecto especial de grado',
        who: 'Ingeniería mecánica, electrónica o informática, con el 8.º semestre aprobado',
        when: 'Convocatoria continua',
        how: 'Carta de motivación, historial académico y resumen curricular',
      },
      {
        title: 'Semillero de robótica',
        who: 'Ingeniería mecánica, electrónica o informática, con el 3.er semestre aprobado',
        when: 'Hasta la primera semana de cada semestre',
        how: 'Carta de motivación e historial académico',
      },
      {
        title: 'Semillero de mecanizado',
        who: 'Ingeniería mecánica, con el 3.er semestre aprobado',
        when: 'Hasta la primera semana de cada semestre',
        how: 'Carta de motivación e historial académico',
      },
    ],
    send: 'Los documentos se envían a',
    other: '¿No encajas en ninguna? Envía una carta de motivación al mismo correo.',
  },
  contact: {
    title: 'Escríbenos',
    person: 'Responsable',
    email: 'Correo',
    address: 'Dirección',
    addressLines: ['Campus UNET, edificio C (sótano)', 'Av. Universidad, Paramillo', 'San Cristóbal, Venezuela'],
    map: 'Ver la UNET en el mapa',
    social: 'Redes',
    form: {
      topic: 'Motivo',
      topics: { service: 'Necesito un servicio', partner: 'Quiero apoyar o colaborar', join: 'Quiero unirme al laboratorio', other: 'Otro' },
      name: 'Nombre',
      email: 'Correo',
      organization: 'Empresa o institución (opcional)',
      message: 'Mensaje',
      send: 'Enviar mensaje',
      sending: 'Enviando…',
      sent: 'Mensaje enviado. Gracias por escribirnos.',
      failed: 'No se pudo enviar. Inténtalo de nuevo o escríbenos a',
      privacy: 'Usamos estos datos solo para responderte. El envío lo gestiona Web3Forms.',
      draft: 'Borrador: este formulario todavía no envía mensajes.',
    },
  },
  footer: {
    university: 'Universidad Nacional Experimental del Táchira',
    place: 'San Cristóbal, Venezuela',
    funding: 'Con financiamiento del Decanato de Investigación de la UNET.',
    license: 'Contenido bajo licencia',
    updated: 'Última actualización:',
  },
  notFound: {
    title: 'Página no encontrada',
    lead: 'La dirección no existe o cambió.',
    back: 'Volver al inicio',
  },
}

export type Dictionary = typeof es

export default es
