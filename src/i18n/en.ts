import type { Dictionary } from './es'

const en: Dictionary = {
  meta: {
    title: 'Laboratorio de Prototipos | UNET',
    description:
      'Mechanical design, electronics, robotics and prototyping at the Universidad Nacional Experimental del Táchira. Services, joint projects and student research groups in San Cristóbal, Táchira, Venezuela.',
    notFoundTitle: 'Page not found | Laboratorio de Prototipos',
  },
  header: {
    brand: 'Laboratorio de Prototipos',
    cta: 'Tell us your idea',
    switchTo: 'Español',
    switchLabel: 'View the site in Spanish',
    menu: 'Menu',
    nav: 'Sections',
    links: {
      investigacion: 'Research',
      proyectos: 'Projects',
      servicios: 'Services',
      galeria: 'Gallery',
      alianzas: 'Partners',
      equipo: 'Team',
      unete: 'Join us',
    },
  },
  hero: {
    title: 'We turn ideas into prototypes that work',
    lead: 'We combine emerging technologies, such as artificial intelligence, with mechanical design, electronics and robotics to solve real challenges in industry and academia.',
    service: 'Tell us what you need',
    partner: 'Support a project',
  },
  about: {
    title: 'From academia to industry',
    paragraphs: [
      'We develop solutions to specific problems in industry and society: from consulting and process automation to building AI agents, machines and electronic devices.',
      'We start from the problem, design the solution and turn it into a prototype that is built, tested and validated before it is put into practice.',
    ],
    facts: [
      { value: '1995', label: 'year founded, in San Cristóbal, Táchira, Venezuela' },
      { value: '4', label: 'research lines' },
      { value: '4', label: 'projects under way' },
    ],
    cta: 'Discover our projects',
  },
  research: {
    title: 'Research that becomes machines',
    cta: { text: 'Facing a technical challenge in one of these areas?', action: 'Bring us your challenge' },
    related: 'Related work',
    lines: [
      {
        title: 'Robotics',
        text: 'Design, mechatronic integration, control and software architectures for mobile robots and manipulators. The focus is on field robotics: robots that perceive the terrain with 3D point clouds and computer vision, and plan how to overcome obstacles.',
        items: ['Lázaro mobile robot', 'Planners for navigation and obstacle crossing', 'Prototypes for competitive and educational robotics'],
      },
      {
        title: 'Biomechanics',
        text: 'Mechanical engineering, ergonomics and mechatronics applied to the study of the human body and to physical assistance devices, especially technical aids for people with reduced mobility.',
        items: ['Articulated prostheses', 'Assistance mechanisms for transferring patients', 'Ergonomics in workstation design'],
      },
      {
        title: 'Mechanical design',
        text: 'The basis of everything the lab develops: kinematic synthesis, mechanism sizing, selection of machine elements and design for manufacturing (CAD/CAM). Stiffness, weight and performance are optimised before anything is made in the workshop.',
        items: ['Structures and passive suspension for rovers', 'Transmission systems and structures for machines and mechanisms'],
      },
      {
        title: 'Modelling and simulation',
        text: 'Virtual validation before building. Mathematical models, finite element analysis (FEA) and multibody simulation predict how a system will behave under different loads and terrains.',
        items: ['Multibody simulation of robotic vehicles (MSC ADAMS)', 'Kinematic simulators for skid-steer robots', 'Finite elements in biomechanics and structures'],
      },
    ],
  },
  projects: {
    title: 'Projects under way',
    cta: { text: 'Your support can take one of these projects further.', action: 'Support a project' },
    lead: 'All four are funded by the UNET Research Office (Decanato de Investigación).',
    items: [
      {
        period: '2016–2026',
        title: 'Improving the navigability of mobile robots on uneven terrain',
        text: 'Strategies and indicators that help a robot move better on sloping terrain: suspension, obstacle detection, friction, rollover risk and energy use.',
      },
      {
        period: '2023–2026',
        title: 'Computational architecture based on the emergent systems paradigm for distributed control systems',
        text: 'A distributed control architecture and a methodology for developing applications with it, with case studies in Industry 4.0 and smart environments.',
      },
      {
        period: '2025–2026',
        title: 'Development of an educational robotics kit as a teaching resource for secondary schools',
        text: 'A kit for assembling four different robots, with its mechanical parts, electronic components and classroom activities.',
      },
      {
        period: '2025–2026',
        title: 'Development of the 4links-bogie rover for exploring uneven terrain',
        text: 'A new rover, from technical specifications to the analysis of its stability, traction and ability to overcome obstacles.',
      },
    ],
  },
  results: {
    title: 'What we have built',
    cta: { text: 'The next prototype could be yours.', action: 'Start my prototype' },
    paper: 'Read the paper',
    developments: {
      lazaro: { title: 'Lázaro robot', text: 'A mobile robot with an arm that makes contact with the ground to move over uneven terrain.' },
      laquintasaura: { title: 'Laquintasaura animatronic', text: 'Mechanical design of a Venezuelan dinosaur for museum display.' },
      arm: { title: 'Educational robotic arm', text: 'A mass-optimised arm with five degrees of freedom, for teaching.' },
      crane: { title: 'Bridge crane monitoring', text: 'A system that combines a 3D LiDAR and convolutional neural networks.' },
    },
    publicationsTitle: 'Recent publications',
  },
  services: {
    title: 'From your idea to the finished part',
    lead: 'We design, automate and manufacture for companies, institutions and entrepreneurs.',
    groups: [
      { title: 'Mechanical design', kind: 'Consulting', items: ['Stress analysis', 'Mechanism synthesis', 'Machine design', 'Digitisation of drawings'] },
      {
        title: 'Automation',
        kind: 'Consulting and development',
        items: ['PLC and SCADA systems', 'Electronic design', 'Web applications', 'Active vibration control in flexible structures'],
      },
      {
        title: 'Robotics',
        kind: 'Consulting and development',
        items: ['Automation with robots', 'Selection of industrial robots', 'Modelling of robotic structures with flexible elements'],
      },
      { title: 'AI-based solutions', kind: 'Consulting and development', items: ['AI agents', 'Data analytics'] },
      { title: 'Machining', kind: 'Workshop', items: ['Lathe', 'Milling machine', 'Shaper'] },
    ],
    cta: { title: 'Is your challenge not on the list?', text: 'Tell us what you need to solve and we will look for the solution together.', action: 'Tell us what you need' },
  },
  partners: {
    title: 'Drive the technology made in Táchira',
    ways: [
      {
        title: 'Support a project under way',
        text: 'Interested in funding one of our projects or taking it to a real case? Write to us and let’s talk.',
        action: 'Support a project',
      },
      {
        title: 'Propose a joint project',
        text: 'We carry out joint projects in mechanical design, robotics and automation with academia, industry and the community.',
        action: 'Propose a project',
      },
    ],
  },
  gallery: {
    title: 'Where ideas take shape',
    lead: 'Take a look at the workshop and the spaces where we design, build and test every prototype.',
    open: 'Enlarge',
    close: 'Close',
    previous: 'Previous photo',
    next: 'Next photo',
    photos: {
      'taller-torno': 'Students working on a machine in the machining workshop',
      'robots-rover': 'Wheeled mobile robot prototypes',
      'robot-estudiante': 'Students working on a prototype',
      'taller-fresadora': 'Machine tools in the machining workshop',
      'equipo-computadoras': 'Students working at the laboratory computers',
      'taller-prensa': 'Hydraulic press in the workshop',
      competencias: 'Robotics competition posters in the laboratory',
      'taller-tornos': 'Lathes in the machining workshop',
    },
  },
  team: {
    title: 'The team behind every prototype',
    pending: 'Bio under construction.',
    previous: 'Previous',
    next: 'Next',
    pause: 'Pause the carousel',
    play: 'Resume the carousel',
    more: 'Read more',
    less: 'Read less',
    cta: { text: 'Put this team to work on your project.', action: 'Talk to the team' },
    people: {
      jesus: {
        role: 'Head of the laboratory',
        bio: 'Mechanical engineer with a master’s degree in electronic engineering, both from UNET, and a PhD in mechatronic engineering from the University of Málaga (Spain). Teaches Mechanical Design II and Introduction to Robotics in the mechanical design unit. Author of 50 articles in journals and conference proceedings. Research focuses on mobile robotics, mechanical design and, more recently, artificial intelligence.',
        tags: ['Mobile robotics', 'Mechanical design', 'Mechatronics', 'Electronics', 'Artificial intelligence', 'Teaching'],
      },
      franklyn: {
        role: 'Researcher',
        bio: 'Mechanical engineer from UNET (2000), with a master’s degree in Mechanical Engineering (2006) and a Dr.-\u2060Ing., equivalent to a PhD, from Technische Universität Clausthal, Germany (2016). Professor at UNET, with experience leading its mechanical design group. Has published articles in scientific journals and contributions to the proceedings of international conferences. Research focuses on mechanical design, flexible structures and robotics.',
        tags: ['Mechanical design', 'Flexible structures', 'Robotics', 'Teaching'],
      },
      marcel: {
        role: 'Researcher',
        bio: 'Marcel Simeón García Medina is an Electronic Engineer from UNET, with a Master’s degree in Research and Development Project Management from URBE and a PhD in Applied Sciences from Universidad de Los Andes (ULA). Professor of industrial control and researcher at the Laboratorio de Prototipos, UNET. Extensive experience in the oil sector (PDVSA), industrial automation and information technology. Author of international scientific publications and reviewer for IEEE and Springer Nature. Research lines include educational robotics, distributed artificial intelligence, multi-agent systems, emergent control, energy systems and knowledge management.',
        tags: ['Educational robotics', 'Distributed AI', 'Multi-agent systems', 'Emergent control', 'Energy systems', 'Industrial automation'],
      },
      grecia: {
        role: 'Annex Workshop Supervisor',
        bio: 'Mechanical engineer from UNET, with a diploma in University Teaching from Universidad Pedagógica Experimental Libertador (UPEL) and training in CNC machining from INCES. Professional career focused on conventional and CNC machining. Member of the UNET Research Office team as supervisor of the annex workshop of the Laboratorio de Prototipos. Also tutors the machining research groups, which cover machine tools, metrology, fits and design. With a hands-on approach, guides students in making parts and components that meet real needs and in improving the workshop itself, encouraging innovation and problem solving.',
        tags: ['CNC machining', 'Conventional machining', 'Metrology', 'Machine tools', 'Teaching'],
      },
      angel: {
        role: 'Guest researcher',
        bio: 'Specialist in artificial intelligence and robotics with experience in software development, DevOps and product leadership. Designs scalable technology solutions that solve real business problems, combining technical architecture and strategic vision. Passionate about technology and animal welfare.',
        tags: ['AI', 'Robotics', 'Product', 'DevOps', 'Software developer', 'Agents', 'Tech Lead'],
      },
    },
  },
  join: {
    title: 'Learn by building',
    apply: 'Apply',
    applyMessage: 'I want to apply for:',
    motivation: 'My motivation: ',
    labels: { who: 'Who', when: 'Deadline', how: 'What to send' },
    openings: [
      {
        title: 'Undergraduate thesis project',
        who: 'Mechanical, electronic or computer engineering, with the 8th semester completed',
        when: 'Open all year',
        how: 'For now, it is enough to tell us your motivation (in the form). We will ask you for any additional documents when we reply',
      },
      {
        title: 'Robotics research group',
        who: 'Mechanical, electronic or computer engineering, with the 3rd semester completed',
        when: 'Until the first week of each semester',
        how: 'For now, it is enough to tell us your motivation (in the form). We will ask you for any additional documents when we reply',
      },
      {
        title: 'Machining research group',
        who: 'Mechanical engineering, with the 3rd semester completed',
        when: 'Until the first week of each semester',
        how: 'For now, it is enough to tell us your motivation (in the form). We will ask you for any additional documents when we reply',
      },
    ],
    send: 'Apply and write your motivation in the form.',
  },
  contact: {
    title: 'Tell us your idea',
    lead: 'Tell us what you want to design, automate, manufacture or research, and we start talking.',
    person: 'Head of the lab',
    address: 'Address',
    addressLines: ['UNET campus, building C (basement)', 'Av. Universidad, Paramillo', 'San Cristóbal, Táchira, Venezuela'],
    map: 'Map of Universidad Nacional Experimental del Táchira',
    social: 'Social media',
    form: {
      topic: 'Subject',
      topics: { service: 'I want to request a service', partner: 'I want to support or propose a project', join: 'I want to join the lab', other: 'Something else' },
      name: 'Name',
      email: 'Email',
      organization: 'Company or institution (optional)',
      message: 'Message',
      send: 'Send message',
      sending: 'Sending…',
      sent: 'Message sent. Thank you for writing.',
      failed: 'The message could not be sent. Try again or write to us at',
      privacy: 'We use these details only to reply to you. Delivery is handled by Web3Forms.',
      draft: 'Draft: this form does not send messages yet.',
    },
  },
  footer: {
    university: 'Universidad Nacional Experimental del Táchira',
    place: 'San Cristóbal, Táchira, Venezuela',
    funding: 'Funded by the UNET Research Office (Decanato de Investigación).',
    license: 'Content licensed under',
    updated: 'Last updated:',
  },
  notFound: {
    title: 'Page not found',
    lead: 'This address does not exist or has changed.',
    back: 'Back to home',
  },
}

export default en
