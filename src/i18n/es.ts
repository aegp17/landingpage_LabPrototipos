const es = {
  meta: {
    title: 'Laboratorio de Prototipos | UNET',
    description:
      'Diseño mecánico, electrónica, robótica y prototipado en la Universidad Nacional Experimental del Táchira. Servicios, proyectos conjuntos y semilleros de investigación en San Cristóbal, Táchira, Venezuela.',
    notFoundTitle: 'Página no encontrada | Laboratorio de Prototipos',
  },
  header: {
    brand: 'Laboratorio de Prototipos',
    cta: 'Cuéntanos tu idea',
    switchTo: 'English',
    switchLabel: 'Ver el sitio en inglés',
    menu: 'Menú',
    nav: 'Secciones',
    links: {
      investigacion: 'Investigación',
      proyectos: 'Proyectos',
      servicios: 'Servicios',
      galeria: 'Galería',
      alianzas: 'Alianzas',
      equipo: 'Equipo',
      unete: 'Únete',
    },
  },
  hero: {
    title: 'Convertimos ideas en prototipos que funcionan',
    lead: 'Unimos tecnologías emergentes, como la inteligencia artificial, con diseño mecánico, electrónica y robótica para resolver retos reales de la industria y la academia.',
    service: 'Cuéntanos tu necesidad',
    partner: 'Apoyar un proyecto',
  },
  about: {
    title: 'De la academia a la industria',
    paragraphs: [
      'Desarrollamos soluciones para problemas concretos de la industria y la sociedad: desde la consultoría y la automatización de procesos hasta la construcción de agentes de IA, máquinas y dispositivos electrónicos.',
      'Partimos del problema, diseñamos la solución y la convertimos en un prototipo que se construye, se prueba y se valida antes de llevarlo a la práctica.',
    ],
    facts: [
      { value: '1995', label: 'año de creación, en San Cristóbal, Táchira, Venezuela' },
      { value: '4', label: 'líneas de investigación' },
      { value: '4', label: 'proyectos en marcha' },
    ],
    cta: 'Descubre nuestros proyectos',
  },
  research: {
    title: 'Investigación que se convierte en máquinas',
    cta: { text: '¿Tienes un reto técnico en alguna de estas áreas?', action: 'Plantéanos tu reto' },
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
    cta: { text: 'Tu apoyo puede llevar uno de estos proyectos más lejos.', action: 'Apoyar un proyecto' },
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
    cta: { text: 'El próximo prototipo puede ser el tuyo.', action: 'Empezar mi prototipo' },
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
    title: 'De tu idea a la pieza terminada',
    lead: 'Diseñamos, automatizamos y fabricamos para empresas, instituciones y emprendedores.',
    groups: [
      { title: 'Diseño mecánico', kind: 'Consultoría', items: ['Análisis de esfuerzos', 'Síntesis de mecanismos', 'Diseño de máquinas', 'Digitalización de planos'] },
      {
        title: 'Automatización',
        kind: 'Consultoría y desarrollo',
        items: ['PLC y sistemas SCADA', 'Diseño electrónico', 'Aplicaciones web', 'Control activo de vibraciones en estructuras flexibles'],
      },
      {
        title: 'Robótica',
        kind: 'Consultoría y desarrollo',
        items: ['Automatización con robots', 'Selección de robots industriales', 'Modelado de estructuras robóticas con elementos flexibles'],
      },
      { title: 'Soluciones basadas en IA', kind: 'Consultoría y desarrollo', items: ['Agentes de IA', 'Analítica de datos'] },
      { title: 'Mecanizado', kind: 'Taller', items: ['Torno', 'Fresadora', 'Cepilladora'] },
    ],
    cta: { title: '¿Tu reto no está en la lista?', text: 'Cuéntanos qué necesitas resolver y buscamos juntos la solución.', action: 'Cuéntanos tu necesidad' },
  },
  partners: {
    title: 'Impulsa la tecnología que se hace en el Táchira',
    ways: [
      {
        title: 'Apoya un proyecto en marcha',
        text: '¿Te interesa financiar uno de nuestros proyectos o llevarlo a un caso real? Escríbenos y lo conversamos.',
        action: 'Apoyar un proyecto',
      },
      {
        title: 'Propón un proyecto conjunto',
        text: 'Desarrollamos proyectos conjuntos de diseño mecánico, robótica y automatización con la academia, la industria y la comunidad.',
        action: 'Proponer un proyecto',
      },
    ],
  },
  gallery: {
    title: 'Donde las ideas toman forma',
    lead: 'Recorre el taller y los espacios donde diseñamos, fabricamos y probamos cada prototipo.',
    open: 'Ampliar',
    close: 'Cerrar',
    previous: 'Foto anterior',
    next: 'Foto siguiente',
    photos: {
      'taller-torno': 'Estudiantes trabajando en una máquina del taller de mecanizado',
      'robots-rover': 'Prototipos de robots móviles con ruedas',
      'robot-estudiante': 'Estudiantes trabajando en un prototipo',
      'taller-fresadora': 'Máquinas herramientas del taller de mecanizado',
      'equipo-computadoras': 'Estudiantes trabajando en las computadoras del laboratorio',
      'taller-prensa': 'Prensa hidráulica del taller',
      competencias: 'Carteles de competencias de robótica en el laboratorio',
      'taller-tornos': 'Tornos del taller de mecanizado',
    },
  },
  team: {
    title: 'El equipo detrás de cada prototipo',
    pending: 'Bio en construcción.',
    previous: 'Anterior',
    next: 'Siguiente',
    pause: 'Pausar el carrusel',
    play: 'Reanudar el carrusel',
    more: 'Leer más',
    less: 'Leer menos',
    cta: { text: 'Pon a este equipo a trabajar en tu proyecto.', action: 'Hablar con el equipo' },
    people: {
      jesus: {
        role: 'Responsable del laboratorio',
        bio: 'Ingeniero mecánico con maestría en ingeniería electrónica, ambas por la UNET, y doctorado en ingeniería mecatrónica por la Universidad de Málaga (España). Es profesor del núcleo de diseño mecánico, donde dicta Diseño Mecánico II e Introducción a la Robótica. Tiene 50 artículos publicados en revistas y memorias de congresos. Su investigación se centra en la robótica móvil, el diseño mecánico y, recientemente, la inteligencia artificial.',
        tags: ['Robótica móvil', 'Diseño mecánico', 'Mecatrónica', 'Electrónica', 'Inteligencia artificial', 'Docencia'],
      },
      franklyn: {
        role: 'Investigador',
        bio: 'Ingeniero mecánico por la UNET (2000), magíster en Ingeniería Mecánica (2006) y Dr.-\u2060Ing., equivalente a un doctorado, por la Technische Universität Clausthal, Alemania (2016). Es profesor de la UNET, donde ha dirigido el grupo de diseño mecánico. Ha publicado artículos en revistas científicas y contribuciones en memorias de congresos internacionales. Investiga en diseño mecánico, estructuras flexibles y robótica.',
        tags: ['Diseño mecánico', 'Estructuras flexibles', 'Robótica', 'Docencia'],
      },
      marcel: {
        role: 'Investigador',
        bio: 'Marcel Simeón García Medina es Ingeniero Electrónico por la UNET, Magíster en Gerencia de Proyectos de Investigación y Desarrollo por la URBE y Doctor en Ciencias Aplicadas por la Universidad de Los Andes (ULA). Es profesor de control industrial e investigador del Laboratorio de Prototipos de la UNET. Posee amplia experiencia en el sector petrolero (PDVSA), automatización industrial y tecnologías de la información. Autor de publicaciones científicas internacionales y árbitro para IEEE y Springer Nature. Sus líneas de investigación incluyen robótica educativa, inteligencia artificial distribuida, sistemas multiagente, control emergente, sistemas energéticos y gestión del conocimiento.',
        tags: ['Robótica educativa', 'IA distribuida', 'Sistemas multiagente', 'Control emergente', 'Sistemas energéticos', 'Automatización industrial'],
      },
      grecia: {
        role: 'Supervisora del Taller Anexo',
        bio: 'Ingeniero mecánico egresada de la UNET, con un diplomado en Docencia Universitaria de la Universidad Pedagógica Experimental Libertador (UPEL) y formación en mecanizado CNC del INCES. Su trayectoria profesional se centra en el mecanizado convencional y CNC. Forma parte del equipo del Decanato de Investigación como supervisora del Taller Anexo del Laboratorio de Prototipos. Es también tutora de los semilleros de investigación en mecanizado, que abarcan el manejo de máquinas herramientas, metrología, ajustes y diseño. Con un enfoque práctico, guía a los estudiantes en la elaboración de piezas y componentes que cubren necesidades reales y en mejoras operativas del propio taller, y fomenta así la innovación y la resolución de problemas.',
        tags: ['Mecanizado CNC', 'Mecanizado convencional', 'Metrología', 'Máquinas herramientas', 'Docencia'],
      },
      angel: {
        role: 'Investigador invitado',
        bio: 'Especialista en inteligencia artificial y robótica con experiencia en desarrollo de software, DevOps y liderazgo de producto. Diseña soluciones tecnológicas escalables que resuelven problemas reales de negocio, combinando arquitectura técnica y visión estratégica. Apasionado por la tecnología y el bienestar animal.',
        tags: ['IA', 'Robótica', 'Producto', 'DevOps', 'Desarrollador de software', 'Agentes', 'Tech Lead'],
      },
    },
  },
  join: {
    title: 'Fórmate construyendo',
    apply: 'Postularme',
    applyMessage: 'Quiero postularme a:',
    motivation: 'Mi motivación: ',
    labels: { who: 'Quiénes', when: 'Plazo', how: 'Qué enviar' },
    openings: [
      {
        title: 'Proyecto especial de grado',
        who: 'Ingeniería mecánica, electrónica o informática, con el 8vo semestre aprobado',
        when: 'Convocatoria continua',
        how: 'Por ahora nos basta que expreses tu motivación (en el formulario). La documentación adicional te la pedimos al responderte',
      },
      {
        title: 'Semillero de robótica',
        who: 'Ingeniería mecánica, electrónica o informática, con el 3er semestre aprobado',
        when: 'Hasta la primera semana de cada semestre',
        how: 'Por ahora nos basta que expreses tu motivación (en el formulario). La documentación adicional te la pedimos al responderte',
      },
      {
        title: 'Semillero de mecanizado',
        who: 'Ingeniería mecánica, con el 3er semestre aprobado',
        when: 'Hasta la primera semana de cada semestre',
        how: 'Por ahora nos basta que expreses tu motivación (en el formulario). La documentación adicional te la pedimos al responderte',
      },
    ],
    send: 'Postúlate y escribe tu motivación en el registro.',
  },
  contact: {
    title: 'Cuéntanos tu idea',
    lead: 'Dinos qué quieres diseñar, automatizar, fabricar o investigar, y empezamos a conversar.',
    person: 'Responsable',
    address: 'Dirección',
    addressLines: ['Campus UNET, edificio C (sótano)', 'Av. Universidad, Paramillo', 'San Cristóbal, Táchira, Venezuela'],
    map: 'Mapa de la Universidad Nacional Experimental del Táchira',
    social: 'Redes',
    form: {
      topic: 'Motivo',
      topics: { service: 'Quiero solicitar un servicio', partner: 'Quiero apoyar o proponer un proyecto', join: 'Quiero unirme al laboratorio', other: 'Otro' },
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
    place: 'San Cristóbal, Táchira, Venezuela',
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
