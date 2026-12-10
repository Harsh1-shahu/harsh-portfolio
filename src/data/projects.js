import aquascapesImage from '../Assets/bg-outdoor.jpg'
import aquaHome from '../Assets/HomePageShowcase.png'
import aquaProducts from '../Assets/EquipmentPageShowcase.png'
import aquaAbout from '../Assets/AboutPageShowcase.png'
import aquaAdmin from '../Assets/AdminDashboardShowcase.png'
import aquaAI from '../Assets/AI3DModelShowcase.png'
// Crumb & Crema Project Images
import cremaHome from '../Assets/Crumb&CremaHomePage.png'
import cremaCoffee from '../Assets/Crumb&CremaCoffeePage.png'
import cremaTea from '../Assets/Crumb&CremaTeaPage.png'
import cremaDesserts from '../Assets/Crumb&CremaDessertPage.png'
import cremaDashboard from '../Assets/Crumb&CremaDashboardPage.png'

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
  // PERSONAL PROJECT - CRUMB & CREMA
  // ==========================================

  {
    number: '02',

    category: 'personal',

    name: 'Crumb & Crema',

    type: 'Café website · Digital menu · Admin dashboard',

    role: 'Full-Stack Developer',

    stack: 'React / Vite / Node.js / Express.js / MongoDB',

    image: cremaHome,

    screenshots: [
      {
        src: cremaHome,
        label: 'Homepage — Interactive Café Experience',
      },
      {
        src: cremaCoffee,
        label: 'Coffee Menu — Product Catalogue',
      },
      {
        src: cremaTea,
        label: 'Tea Menu — Product Discovery',
      },
      {
        src: cremaDesserts,
        label: 'Desserts Menu — Product Listing',
      },
      {
        src: cremaDashboard,
        label: 'Admin Dashboard — Menu Management',
      },
    ],

    features: [
      'Responsive café website with modern editorial UI',
      'Interactive 3D coffee cup presentation',
      'Dynamic coffee, tea and dessert catalogue',
      'Real-time menu search and category filtering',
      'Product sorting and recommendation controls',
      'Special offers and discounted pricing',
      'New arrivals and featured product management',
      'Staff administration dashboard',
      'Create, edit and delete menu items',
      'Product availability management',
      'Dashboard statistics and menu overview',
      'Responsive desktop and mobile interfaces',
    ],

    caseStudy: [
      {
        title: 'Project Objective',

        text:
          'Designed and developed a modern café platform that combines an immersive digital experience with a practical menu management system.',
      },

      {
        title: 'Frontend Experience',

        text:
          'Created a responsive, brand-focused interface featuring warm colour palettes, editorial typography, interactive visuals, searchable menus and category-based product discovery.',
      },

      {
        title: 'Administration & Menu Management',

        text:
          'Developed a dedicated staff dashboard for managing menu items, product pricing, availability, special offers, featured products and new arrivals.',
      },

      {
        title: 'Responsive Design',

        text:
          'Designed the public website and administration dashboard to provide a consistent experience across desktop, tablet and mobile devices.',
      },
    ],

    className: 'project-wide',

    url: 'https://crumbandcrema.netlify.app',

    description:
      'An independently developed full-stack café platform combining an immersive visual experience, dynamic digital menus, product discovery, special offers and a dedicated administration dashboard for efficient menu management.',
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