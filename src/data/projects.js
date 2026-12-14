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

// Review Management System Project Images
import reviewHome from '../Assets/Review&QR.png'
import reviewCompany from '../Assets/ReviewCompanyDashboard.png'
import reviewEmployee from '../Assets/ReviewEmployeeDashboard.png'
import reviewAdmin from '../Assets/ReviewAdminDashboard.png'

// Rasoi Restaurant Management System Images
import rasoiOwner from '../Assets/RasoiOwnerDashboard.png'
import rasoiWaiter from '../Assets/RasoiWaiterDashboard.png'
import rasoiKitchen from '../Assets/RasoiKitchenDashboard.png'

export const projects = [

  // ==========================================
  // PERSONAL PROJECT - AQUASCAPES
  // ==========================================

  {
    number: '01',

    category: 'personal',

    name: 'Aquascapes',

    type:
      'Industrial product catalogue · AI assistant · 3D visualization',

    role: 'Full-Stack Developer',

    stack:
      'React / Vite / Tailwind CSS / Node.js / Express.js / MongoDB / JWT / Cloudinary / Gemini AI / Triverse AI / GSAP',

    image: aquaHome,

    screenshots: [
      {
        src: aquaHome,
        label: 'Homepage — Interactive Business Website',
      },
      {
        src: aquaProducts,
        label: 'Equipment Catalogue — Product Discovery',
      },
      {
        src: aquaAbout,
        label: 'About Us — Company & Business Overview',
      },
      {
        src: aquaAdmin,
        label: 'Admin Dashboard — Business Management & Analytics',
      },
      {
        src: aquaAI,
        label: 'AI 3D Generator — Multi-View Image to 3D Model',
      },
    ],

    features: [
      'Full-stack industrial product showcase platform',
      'Garden and outdoor fitness equipment catalogue',
      'Automobile parts and component categories',
      'Hardware and fasteners product categories',
      'Materials and mining product categories',
      'Dynamic API-driven product and category listings',
      'Interactive product discovery and detailed product information',
      'Responsive public-facing business website',
      'Scroll-driven frame animations using GSAP',
      'Smooth scrolling and interactive visual experiences',
      'Google Gemini AI-powered customer assistant',
      'Catalogue-aware AI product recommendations and information',
      'Guided AI-powered customer enquiry collection',
      'WhatsApp enquiry integration',
      'Customer enquiry submission and management',
      'JWT-based admin authentication',
      'Centralized product and category management',
      'Product activation and deactivation controls',
      'Cloudinary-based image uploads and media management',
      'Triverse AI-powered image-to-3D model generation',
      'Multi-view product image processing',
      'Configurable polygon limits and texture resolution',
      'Turbo 3D model generation settings',
      'Asynchronous generation status and progress tracking',
      'AI credit balance monitoring',
      'Interactive 3D product model previews',
      'Visitor tracking and traffic source analytics',
      'Enquiry statistics and dashboard reporting',
      'SEO metadata and structured data integration',
      'XML sitemap and robots.txt configuration',
      'Google Search Console integration',
      'Responsive desktop, tablet and mobile interfaces',
      'REST API and MongoDB database integration',
      'Frontend deployment on Netlify and backend deployment on Railway',
    ],

    caseStudy: [
      {
        title: 'Project Objective',

        text:
          'Designed and developed a comprehensive full-stack business platform for Aquascapes to establish its digital presence, showcase its diverse product portfolio, simplify customer enquiries and provide centralized administration of business content and product information.',
      },

      {
        title: 'Business & Product Catalogue',

        text:
          'Developed a structured product showcase covering Garden & Outdoor Fitness, Automobile Parts, Hardware & Fasteners, and Materials & Mining. The platform enables visitors to discover relevant product categories and explore equipment information through a responsive, API-driven catalogue.',
      },

      {
        title: 'Interactive Frontend Experience',

        text:
          'Created a modern and responsive business website using React, Vite and Tailwind CSS, featuring reusable components, scroll-triggered animations, smooth scrolling, interactive product presentations and consistent visual styling across desktop and mobile devices.',
      },

      {
        title: 'Gemini AI Customer Assistant',

        text:
          'Integrated Google Gemini AI to develop a website-specific conversational assistant capable of answering Aquascapes-related questions using supplied company knowledge and active product catalogue data. The assistant provides product information and guides visitors through structured customer enquiry flows.',
      },

      {
        title: 'AI-Powered 3D Model Generation',

        text:
          'Integrated Triverse AI to transform multiple product images into textured 3D models. Developed configurable generation controls for polygon limits, texture resolution and turbo processing, along with asynchronous task tracking, generation progress indicators and AI credit balance monitoring.',
      },

      {
        title: 'Interactive 3D Product Visualization',

        text:
          'Implemented interactive 3D model previews that allow visitors to explore supported equipment from different viewing angles, providing a more informative product presentation than traditional static product images.',
      },

      {
        title: 'Administration & Content Management',

        text:
          'Developed a dedicated administration dashboard with JWT-based authentication, product and category management, availability controls, Cloudinary image uploads, generated 3D asset management and customer enquiry monitoring.',
      },

      {
        title: 'Customer Enquiry & Lead Management',

        text:
          'Implemented customer enquiry forms, WhatsApp communication and AI-assisted enquiry collection. Developed administration tools for reviewing customer requirements and tracking enquiry completion status, creating a centralized workflow for managing potential business leads.',
      },

      {
        title: 'Dashboard & Visitor Analytics',

        text:
          'Designed an analytics dashboard displaying website visitor statistics, traffic sources, product and category totals, customer enquiries, pending requests and completed enquiries, supported by graphical representations of recent enquiry activity.',
      },

      {
        title: 'Backend & Database Architecture',

        text:
          'Developed REST APIs using Node.js and Express.js, with MongoDB and Mongoose for structured management of products, categories, enquiries, administrator accounts, visitor records and AI-generated model information. Implemented controllers, middleware, authentication and request validation.',
      },

      {
        title: 'SEO & Search Visibility',

        text:
          'Implemented page-specific SEO metadata, canonical URLs, Open Graph tags, structured data, XML sitemap and robots.txt configuration. Connected the website to Google Search Console to support crawling, indexing and search performance monitoring.',
      },

      {
        title: 'Cloud Deployment',

        text:
          'Configured the React frontend for deployment on Netlify and the Node.js backend on Railway, with MongoDB database integration and Cloudinary media storage. Connected the application layers through REST APIs and third-party AI services.',
      },
    ],

    className: 'project-wide',

    url: 'https://aquascapes-official.netlify.app',

    description:
      'A comprehensive full-stack business platform showcasing outdoor fitness equipment, automobile parts, hardware and industrial materials. Features an API-driven product catalogue, centralized administration dashboard, Gemini AI customer assistant, Triverse AI-powered 3D model generation, interactive product visualization, WhatsApp enquiries and visitor analytics.',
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
  // PERSONAL PROJECT - REVIEW MANAGEMENT SYSTEM
  // ==========================================

  {
    number: '03',

    category: 'personal',

    name: 'Review Management System',

    type: 'AI-powered platform · QR integration · Role-based dashboards',

    role: 'Full-Stack Developer',

    stack:
      'React / Vite / Node.js / Express.js / MongoDB / JWT / Gemini AI',

    image: reviewHome,

    screenshots: [
      {
        src: reviewHome,
        label: 'Homepage — Role-Based Sign In',
      },
      {
        src: reviewCompany,
        label: 'Company Dashboard — Business & Review Management',
      },
      {
        src: reviewEmployee,
        label: 'Employee Dashboard — QR Code & Review Activity',
      },
      {
        src: reviewAdmin,
        label: 'Master Admin — Centralized Company Management',
      },
    ],

    features: [
      'AI-powered customer review management',
      'Master admin, business and employee dashboards',
      'Role-based authentication and authorization',
      'JWT-based authentication',
      'Company creation and management',
      'Employee account creation and management',
      'Employee-specific QR code generation',
      'QR-based customer feedback collection',
      'Google Gemini AI-powered review suggestions',
      'Google Review integration',
      'Custom review suggestion management',
      'Customer review history and activity tracking',
      'QR scan tracking and review statistics',
      'Average rating and rating distribution analytics',
      'Company and employee account activation controls',
      'Profile and password management',
      'Responsive mobile-first user interface',
      'REST API and MongoDB Atlas integration',
      'Cloud deployment using Netlify and Railway',
    ],

    caseStudy: [
      {
        title: 'Project Objective',

        text:
          'Designed and developed a full-stack review management platform to simplify customer feedback collection, manage business reviews and track employee-specific review activity through QR code integration.',
      },

      {
        title: 'Master Admin Dashboard',

        text:
          'Developed a centralized administration dashboard for creating and managing companies, controlling business accounts and monitoring company, employee, review and review session statistics.',
      },

      {
        title: 'Company Dashboard',

        text:
          'Implemented a dedicated business dashboard for employee management, QR code generation, customizable review suggestions, review history, rating distribution and customer feedback analytics.',
      },

      {
        title: 'Employee Dashboard',

        text:
          'Created personalized employee dashboards featuring individual QR codes, scan statistics, associated review activity and profile management.',
      },

      {
        title: 'AI & QR Code Integration',

        text:
          'Integrated employee-specific QR codes and Google Gemini AI to assist customers in expressing their genuine experiences through relevant review suggestions.',
      },

      {
        title: 'Authentication & Backend Architecture',

        text:
          'Implemented JWT-based authentication, role-based authorization, REST APIs, Express.js controllers and middleware, along with MongoDB and Mongoose for structured data management.',
      },

      {
        title: 'Responsive User Experience',

        text:
          'Designed a mobile-first interface featuring modern dashboard cards, intuitive bottom navigation, accessible controls and consistent visual styling across different screen sizes.',
      },

      {
        title: 'Production Deployment',

        text:
          'Deployed the React frontend on Netlify, the Node.js and Express.js backend on Railway and the database on MongoDB Atlas, connecting all application layers through REST APIs.',
      },
    ],

    className: 'project-wide',

    url: 'https://reviewmanagementsystem.netlify.app',

    github:
      'https://github.com/Harsh1-shahu/Review-Management-System',

    description:
      'An independently developed AI-powered full-stack review management platform featuring master admin, company and employee dashboards, personalized QR codes, Gemini AI-assisted review suggestions, customer feedback analytics and role-based authentication.',
  },



  // ==========================================
  // PERSONAL PROJECT - RASOI
  // ==========================================

  {
    number: '04',

    category: 'personal',

    name: 'Rasoi',

    type: 'Restaurant management · Real-time orders · Role-based dashboards',

    role: 'Full-Stack Developer',

    stack:
      'React / Vite / Node.js / Express.js / MongoDB / Socket.IO / JWT',

    image: rasoiOwner,

    screenshots: [
      {
        src: rasoiOwner,
        label: 'Owner Dashboard — Restaurant Analytics & Management',
      },
      {
        src: rasoiWaiter,
        label: 'Waiter Dashboard — Interactive Table Management',
      },
      {
        src: rasoiKitchen,
        label: 'Kitchen Dashboard — Real-Time Order Processing',
      },
    ],

    features: [
      'Full-stack restaurant management system',
      'Master admin, owner, waiter and kitchen roles',
      'JWT-based authentication and role-based authorization',
      'Centralized restaurant and staff management',
      'Interactive visual restaurant floor plans',
      'Floor-wise and section-wise table management',
      'Table availability, occupancy and cleaning status',
      'Table assignment and dining session management',
      'Digital menu and menu item management',
      'Restaurant order creation and tracking',
      'Real-time communication using Socket.IO',
      'Dedicated kitchen order processing dashboard',
      'New, preparing and ready order status management',
      'Individual order item status tracking',
      'Customer billing and payment management',
      'Daily, weekly and monthly sales analytics',
      'Order statistics and average bill tracking',
      'Pending bills and active session monitoring',
      'Responsive mobile and tablet interfaces',
      'REST API and MongoDB Atlas integration',
      'Cloud deployment using Netlify and Railway',
    ],

    caseStudy: [
      {
        title: 'Project Objective',

        text:
          'Designed and developed a full-stack restaurant management platform to streamline daily restaurant operations, including table management, order processing, kitchen coordination, billing and sales monitoring.',
      },

      {
        title: 'Owner Dashboard',

        text:
          'Developed a centralized restaurant management dashboard featuring daily, weekly and monthly sales statistics, total and completed orders, active dining sessions, pending bills, kitchen activity and table availability.',
      },

      {
        title: 'Interactive Table Management',

        text:
          'Implemented visual restaurant floor plans with floor-wise and section-wise table organization, seating capacity, table assignment and colour-coded availability, occupancy and cleaning statuses.',
      },

      {
        title: 'Waiter Dashboard',

        text:
          'Created a dedicated waiter interface for managing assigned tables, monitoring dining sessions, handling customer orders and coordinating table cleaning activities.',
      },

      {
        title: 'Kitchen Order Management',

        text:
          'Developed a kitchen dashboard for accepting incoming orders, monitoring waiting times, managing individual food items and updating order preparation statuses from new to preparing and ready.',
      },

      {
        title: 'Real-Time Communication',

        text:
          'Integrated Socket.IO to support real-time communication between restaurant modules, helping synchronize order updates and operational activities across connected interfaces.',
      },

      {
        title: 'Billing & Sales Management',

        text:
          'Implemented restaurant billing and payment management with pending bill monitoring, sales summaries and average bill statistics to support daily business operations.',
      },

      {
        title: 'Role-Based Architecture',

        text:
          'Implemented separate master admin, restaurant owner, waiter and kitchen modules using JWT authentication, role-based authorization and dedicated interfaces for different operational responsibilities.',
      },

      {
        title: 'Backend & Database Architecture',

        text:
          'Developed REST APIs using Node.js and Express.js with MongoDB and Mongoose for managing restaurants, staff accounts, tables, menu items, orders, dining sessions, bills and payments.',
      },

      {
        title: 'Responsive User Experience',

        text:
          'Designed a mobile-first application with responsive dashboard cards, interactive floor plans, intuitive bottom navigation and tablet-friendly interfaces suitable for restaurant staff.',
      },

      {
        title: 'Production Deployment',

        text:
          'Deployed the React frontend on Netlify, the Node.js and Express.js backend on Railway and the database on MongoDB Atlas, connecting the application through REST APIs and real-time communication.',
      },
    ],

    className: 'project-wide',

    url: 'https://rasoicloud.netlify.app',

    github: 'https://github.com/Harsh1-shahu/Rasoi',

    description:
      'An independently developed full-stack restaurant management system featuring real-time order processing, interactive restaurant floor plans, dedicated owner, waiter and kitchen dashboards, billing management, sales analytics and role-based authentication.',
  },


  // ==========================================
  // PROFESSIONAL PROJECT - WATER PARK
  // ==========================================

  {
    number: '05',
    category: 'professional',
    name: 'DreamAsia Water & Amusement Park',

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
    number: '06',
    category: 'professional',
    name: 'Bsmart E-commerce website',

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

  // ==========================================
  // PROFESSIONAL PROJECT - HRM
  // ==========================================

  {
    number: '07',

    category: 'professional',

    name: 'Human Resource Management (HRM)',

    type: 'Enterprise Application · Workforce Management',

    company: 'NJ Softtech',

    role: 'Frontend Developer',

    stack:
      'React / TypeScript / Vite / Bootstrap / Redux / Context API / REST APIs',

    image: null,

    screenshots: [],

    url: null,

    features: [
      'Enterprise-level frontend UI development',
      'Responsive application layouts using Bootstrap',
      'Reusable React and TypeScript components',
      'REST API integration and dynamic data rendering',
      'Global state management using Redux',
      'Shared application state using Context API',
      'Frontend and backend integration',
    ],

    contribution:
      'Contributed to frontend UI development, reusable TypeScript components, REST API integration and application state management using Redux and Context API.',

    description:
      'Contributed to the frontend development of an enterprise Human Resource Management application, focusing on responsive user interfaces, reusable components, API-driven functionality and structured application state management.',
  },


  // ==========================================
  // PROFESSIONAL PROJECT - CRM
  // ==========================================

  {
    number: '08',

    category: 'professional',

    name: 'Customer Relationship Management (CRM)',

    type: 'Enterprise Application · Customer Management',

    company: 'NJ Softtech',

    role: 'Frontend Developer',

    stack:
      'React / TypeScript / Vite / Bootstrap / Redux / Context API / REST APIs',

    image: null,

    screenshots: [],

    url: null,

    features: [
      'Responsive enterprise application interfaces',
      'Reusable React and TypeScript UI components',
      'Bootstrap-based interface development',
      'REST API integration and data handling',
      'Dynamic API-driven content rendering',
      'Redux-based global state management',
      'Context API integration',
      'Frontend functionality and user interactions',
    ],

    contribution:
      'Contributed to CRM frontend development, responsive UI components, TypeScript implementation, API integration and centralized application state management.',

    description:
      'Contributed to the development of a Customer Relationship Management application focused on business workflows, customer management interfaces, API-driven data presentation and consistent frontend functionality.',
  },

]

