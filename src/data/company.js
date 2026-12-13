export const NAVIGATION_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Products', to: '/products' },
  { label: 'About', to: '/company' },
  { label: 'Contact', to: '/contact' },
];

export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/yuvoratech',
  instagram: 'https://www.instagram.com/yuvora_tech/',
  tiktok: 'https://www.tiktok.com/@yuvora.tech',
  whatsapp: 'https://wa.me/9779765860097',
  linkedin: null, // Unconfigured until official company profile is provided
};

export const COMPANY_INFO = {
  name: 'YUVORA TECH',
  tagline: 'Software Products & IT Solutions',
  summary:
    'YUVORA TECH builds practical software products and digital solutions that help businesses simplify operations and move forward.',
  location: 'Kathmandu, Nepal',
  origin: 'Kathmandu, Nepal',
  timezone: 'NPT · UTC+05:45',
  contactEmail: 'techyuvora@gmail.com',
  phone: '+977 9765860097',
  phoneHref: 'tel:+9779765860097',
  whatsapp: '+977 9765860097',
  whatsappHref: SOCIAL_LINKS.whatsapp,
  mission:
    'Build practical software products and IT solutions around real business needs.',
  vision:
    'Grow into a respected Nepal-based technology company known for useful products and dependable solutions.',
  principles: [
    {
      index: '01',
      title: 'Start with the need',
      description:
        'Technology should address a real business problem. We value a clear understanding of the work before choosing a solution.',
    },
    {
      index: '02',
      title: 'Keep it practical',
      description:
        'The right solution should be understandable, useful, and suited to the people and processes it serves.',
    },
    {
      index: '03',
      title: 'Build for the long term',
      description:
        'We aim to make thoughtful technology choices that remain useful as a business and its needs change.',
    },
  ],
};
