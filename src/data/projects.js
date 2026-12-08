import aquascapesImage from '../Assets/bg-outdoor.jpg'
import aquaHome from '../Assets/HomePageShowcase.png'
import aquaProducts from '../Assets/EquipmentPageShowcase.png'
import aquaAbout from '../Assets/AboutPageShowcase.png'
import aquaAdmin from '../Assets/AdminDashboardShowcase.png'
import aquaAI from '../Assets/AI3DModelShowcase.png'


export const projects = [
  // ==========================================
  // PERSONAL PROJECT
  // ==========================================

  {
    number: '01',
    category: 'personal',
    name: 'Aquascapes',

    type: 'Business website · Admin dashboard · AI features',

    role: 'Full-Stack Developer',

    stack: 'React / Vite / Tailwind / Node / MongoDB',

    image: aquascapesImage,

    screenshots: [
      {
        src: aquaHome,
        label: 'Homepage Hero Section',
      },
      {
        src: aquaProducts,
        label: 'Equipment Listing Section',
      },
      {
        src: aquaAbout,
        label: 'About Section',
      },
      {
        src: aquaAdmin,
        label: 'Admin Dashboard',
      },
      {
        src: aquaAI,
        label: 'AI Features',
      }
    ],

    features: [
      'Public-facing product website',
      'Admin authentication and product management',
      'Cloudinary image uploads',
      'Customer enquiry flows',
      'AI-powered 3D product generation',
    ],

    className: 'project-wide',

    url: 'https://aquascapes-official.netlify.app',

    description:
      'An independently developed full-stack platform with product management, admin authentication, Cloudinary uploads, enquiry flows and AI-powered 3D product generation.',
  },

  // ==========================================
  // PROFESSIONAL PROJECT - WATER PARK
  // ==========================================

  {
    number: '02',
    category: 'professional',
    name: 'Water Park Website',

    type: 'Tourism & Entertainment',

    company: 'NJ Softtech',

    role: 'Frontend Developer',

    stack: 'React / Tailwind CSS / JavaScript / API',

    image: null,

    screenshots: [],

    url: null,

    features: [
      'Responsive frontend interfaces',
      'Reusable React components',
      'API integration',
      'Interactive user interfaces',
    ],

    contribution:
      'Responsive frontend development, reusable React components, API integration and interactive user interfaces.',

    description:
      'Contributed to the development of a responsive water park website as part of my professional experience at NJ Softtech.',
  },

  // ==========================================
  // PROFESSIONAL PROJECT - E-COMMERCE
  // ==========================================

  {
    number: '03',
    category: 'professional',
    name: 'E-commerce Website',

    type: 'Online Shopping Platform',

    company: 'NJ Softtech',

    role: 'Frontend Developer',

    stack: 'React / Bootstrap / REST API / Context',

    image: null,

    screenshots: [],

    url: null,

    features: [
      'Responsive storefront development',
      'Reusable UI components',
      'API-driven product data',
      'Shared application state management',
    ],

    contribution:
      'Storefront development, reusable UI components, API-driven product data and shared application state management.',

    description:
      'Contributed to an e-commerce platform focused on responsive design, product presentation and user experience.',
  },
]