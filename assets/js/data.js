/**
 * ELBESH STUDIO — Content Configuration
 * --------------------------------------------------------------------------
 * Edit this file to update Services, Portfolio Projects, Digital Products,
 * or Studio Contact details without touching HTML layout markup.
 */

window.STUDIO_DATA = {
  brand: {
    name: 'ELBESH STUDIO',
    arabicName: 'البـش ستوديـو',
    tagline: 'Creative & Digital Solutions.',
    secondaryTagline: 'We Build Brands. We Create Impact.',
    phoneDisplay: '+20 10 13758838',
    whatsappNumber: '201013758838',
    whatsappUrl: 'https://wa.me/201013758838',
    instagramUrl: 'https://www.instagram.com/elbeshstudio/',
    instagramHandle: '@elbeshstudio',
    linkedinUrl: 'https://www.linkedin.com/company/elbesh-studio/',
    email: 'ElbeshStudio@gmail.com',
    location: 'Damietta, Egypt',
  },

  heroConcepts: ['CREATE.', 'DESIGN.', 'BUILD.', 'IMPACT.'],

  keywords: [
    'Creativity',
    'Innovation',
    'Strategy',
    'Digital Excellence',
    'Visual Identity',
    'Professionalism',
    'Impact',
  ],

  /**
   * 01–06 SERVICES
   * Each icon key maps to a bespoke minimalist inline SVG in script.js
   */
  services: [
    {
      index: '01',
      title: 'Branding & Visual Identity',
      shortTitle: 'Branding & Identity',
      icon: 'identity',
      accent: 'Strategy & Systems',
      items: [
        'Brand Strategy',
        'Logo Design',
        'Visual Identity Systems',
        'Brand Guidelines',
        'Brand Development',
      ],
    },
    {
      index: '02',
      title: 'Social Media & Digital Marketing',
      shortTitle: 'Social & Marketing',
      icon: 'marketing',
      accent: 'Growth & Campaigns',
      items: [
        'Social Media Management',
        'Social Media Designs',
        'Content Creation',
        'Marketing Strategies',
        'Campaign Planning',
        'Digital Advertising',
        'Copywriting',
      ],
    },
    {
      index: '03',
      title: 'Photography & Videography',
      shortTitle: 'Photo & Video',
      icon: 'camera',
      accent: 'Visual Storytelling',
      items: [
        'Professional Photography',
        'Product Photography',
        'Commercial Photography',
        'Video Production',
        'Reels & Short-Form Content',
        'Creative Direction',
      ],
    },
    {
      index: '04',
      title: 'Digital Design & Creative Production',
      shortTitle: 'Creative Production',
      icon: 'production',
      accent: 'Art & Assets',
      items: [
        'Graphic Design',
        'Advertising Designs',
        'Marketing Materials',
        'Creative Campaign Concepts',
        'Promotional Visuals',
      ],
    },
    {
      index: '05',
      title: 'Website Development',
      shortTitle: 'Web Development',
      icon: 'web',
      accent: 'Modern Digital Builds',
      items: [
        'Business Websites',
        'Personal Portfolios',
        'Company Profiles',
        'E-commerce Websites',
        'Shopify Stores',
        'Landing Pages',
      ],
    },
    {
      index: '06',
      title: 'Creative & Digital Solutions',
      shortTitle: 'Digital Solutions',
      icon: 'solutions',
      accent: 'Tailored Consulting',
      items: [
        'Digital Consultation',
        'Creative Direction',
        'Digital Experiences',
        'Customized Business Solutions',
      ],
    },
  ],

  /**
   * PORTFOLIO PROJECTS
   * To replace a placeholder with a real screenshot/mockup later:
   * 1. Place the image inside `assets/images/projects/` (e.g. `bonyan-form.jpg`)
   * 2. Set `image: './assets/images/projects/bonyan-form.jpg'`
   * When `image` is null, a tailored editorial placeholder mockup renders automatically.
   */
  projects: [
    {
      index: '01',
      name: 'BONYAN FORM',
      arabicHint: 'بنيان فورم',
      url: 'https://bonyanform.com',
      domain: 'bonyanform.com',
      category: 'Corporate Website / Sports & Landscaping',
      filter: 'websites',
      span: 'wide',
      aspect: '16/10',
      theme: 'bonyan',
      image: null, // Replace with './assets/images/projects/bonyan-form.jpg'
      tagline: 'Architectural Sports & Landscape Engineering',
    },
    {
      index: '02',
      name: 'MOEHAB',
      arabicHint: 'محمد إيهاب',
      url: 'https://moehab.com',
      domain: 'moehab.com',
      category: 'Personal Portfolio / Website Development',
      filter: 'portfolios',
      span: 'narrow',
      aspect: '4/5',
      theme: 'moehab',
      image: null, // Replace with './assets/images/projects/moehab.jpg'
      tagline: 'Minimal Editorial Personal Showcase',
    },
    {
      index: '03',
      name: 'NUVORA MEDIA',
      arabicHint: 'نوفورا ميديا',
      url: 'https://nuvoramedia.netlify.app',
      domain: 'nuvoramedia.netlify.app',
      category: 'Digital Agency Website',
      filter: 'websites',
      span: 'half',
      aspect: '16/11',
      theme: 'nuvora',
      image: null, // Replace with './assets/images/projects/nuvora-media.jpg'
      tagline: 'High-Impact Digital Agency Presence',
    },
    {
      index: '04',
      name: 'MEMORIES EVENTS',
      arabicHint: 'ميموريز إيفنتس',
      url: 'https://memoriesevents.netlify.app',
      domain: 'memoriesevents.netlify.app',
      category: 'Events / Website Development',
      filter: 'websites',
      span: 'half',
      aspect: '16/11',
      theme: 'memories',
      image: null, // Replace with './assets/images/projects/memories-events.jpg'
      tagline: 'Curated Event Experiences & Booking',
    },
    {
      index: '05',
      name: 'CLINICFLOW',
      arabicHint: 'كلينك فلو',
      url: 'https://clinicflow-system.netlify.app',
      domain: 'clinicflow-system.netlify.app',
      category: 'Software / Digital Product',
      filter: 'products',
      span: 'narrow',
      aspect: '4/5',
      theme: 'clinicflow',
      image: null, // Replace with './assets/images/projects/clinicflow.jpg'
      tagline: 'Streamlined Clinic Management SaaS',
    },
    {
      index: '06',
      name: 'ESLAM ABDULLAH',
      arabicHint: 'إسلام عبدالله',
      url: 'https://eslamabdullah.com',
      domain: 'eslamabdullah.com',
      category: 'Personal Portfolio / Website Development',
      filter: 'portfolios',
      span: 'wide',
      aspect: '16/10',
      theme: 'eslam',
      image: null, // Replace with './assets/images/projects/eslam-abdullah.jpg'
      tagline: 'Interactive Creative & Professional Profile',
    },
    {
      index: '07',
      name: 'AWTAD CAPITAL',
      arabicHint: 'أوتاد كابيتال',
      url: 'https://awtaadcapital.com',
      domain: 'awtaadcapital.com',
      category: 'Corporate Website / Digital Presence',
      filter: 'websites',
      span: 'half',
      aspect: '16/10',
      theme: 'awtad',
      image: null, // Replace with './assets/images/projects/awtad-capital.jpg'
      tagline: 'Structured Corporate & Investment Identity',
    },
    {
      index: '08',
      name: 'VEYRO',
      arabicHint: 'فيرو',
      url: 'https://veyro-eg.com',
      domain: 'veyro-eg.com',
      category: 'Brand / Website Development',
      filter: 'products',
      span: 'half',
      aspect: '16/10',
      theme: 'veyro',
      image: null, // Replace with './assets/images/projects/veyro.jpg'
      tagline: 'Bold Brand Identity & Digital Flagship',
    },
  ],

  /**
   * GRAPHIC DESIGN SHOWCASE
   * To replace a placeholder with a real artwork/mockup later:
   * 1. Place the image inside `assets/images/designs/` (e.g. `identity-01.jpg`)
   * 2. Set `image: './assets/images/designs/identity-01.jpg'`
   * When `image` is null, a bespoke editorial design canvas renders automatically.
   */
  graphicDesign: [
    {
      index: '01',
      title: 'Brand Identity System',
      arabicTitle: 'هوية بصرية متكاملة',
      category: 'Visual Identity',
      filter: 'identity',
      ratio: '4/5',
      theme: 'gd-identity',
      tag: 'Logo • Guidelines • Typography',
      description: 'Complete visual identity systems built for clarity, memorability, and consistent presence across print and digital touchpoints.',
      image: null, // Replace with './assets/images/designs/identity-01.jpg'
    },
    {
      index: '02',
      title: 'Social Media Campaign Grid',
      arabicTitle: 'حملات السوشيال ميديا',
      category: 'Social Media',
      filter: 'social',
      ratio: '4/5',
      theme: 'gd-social',
      tag: 'Posts • Carousels • Stories',
      description: 'Scroll-stopping social media visuals crafted to strengthen brand recognition, engage audiences, and drive measurable action.',
      image: null, // Replace with './assets/images/designs/social-01.jpg'
    },
    {
      index: '03',
      title: 'Advertising Key Visuals',
      arabicTitle: 'التصميم الإعلاني',
      category: 'Advertising',
      filter: 'ads',
      ratio: '1/1',
      theme: 'gd-ads',
      tag: 'Campaigns • Posters • Launch Ads',
      description: 'High-impact promotional artwork and campaign key visuals engineered to capture attention instantly on feeds and billboards.',
      image: null, // Replace with './assets/images/designs/ads-01.jpg'
    },
    {
      index: '04',
      title: 'Packaging & Print Collateral',
      arabicTitle: 'المطبوعات والتغليف',
      category: 'Print & Packaging',
      filter: 'print',
      ratio: '4/5',
      theme: 'gd-print',
      tag: 'Cards • Brochures • Packaging',
      description: 'Tactile print-ready stationery, company profiles, book layouts, and packaging designs produced with sharp attention to detail.',
      image: null, // Replace with './assets/images/designs/print-01.jpg'
    },
    {
      index: '05',
      title: 'YouTube & Content Covers',
      arabicTitle: 'أغلفة المحتوى واليوتيوب',
      category: 'Social Media',
      filter: 'social',
      ratio: '16/10',
      theme: 'gd-covers',
      tag: 'Thumbnails • Reels Covers • Banners',
      description: 'Bold, high-CTR thumbnails and channel artwork that elevate creator and brand storytelling across video platforms.',
      image: null, // Replace with './assets/images/designs/covers-01.jpg'
    },
    {
      index: '06',
      title: 'Logo Marks & Monograms',
      arabicTitle: 'تصميم الشعارات',
      category: 'Visual Identity',
      filter: 'identity',
      ratio: '1/1',
      theme: 'gd-logo',
      tag: 'Wordmarks • Arabic & Latin • Symbols',
      description: 'Timeless bilingual Arabic and English logo marks designed on geometric grids for lasting brand equity at any scale.',
      image: null, // Replace with './assets/images/designs/logo-01.jpg'
    },
  ],

  /**
   * SUCCESS PARTNERS / CLIENTS LOGO CURTAIN
   * Temporarily uses `./assets/images/LogoLoader.png` until real partner logos are added.
   * Replace `logo` with `./assets/images/partners/client-name.png` (transparent PNG/SVG recommended).
   */
  partners: [
    { name: 'ELBESH STUDIO', logo: './assets/images/LogoLoader.png', url: null },
    { name: 'Partner Slot 02', logo: './assets/images/LogoLoader.png', url: null },
    { name: 'Partner Slot 03', logo: './assets/images/LogoLoader.png', url: null },
    { name: 'Partner Slot 04', logo: './assets/images/LogoLoader.png', url: null },
    { name: 'Partner Slot 05', logo: './assets/images/LogoLoader.png', url: null },
    { name: 'Partner Slot 06', logo: './assets/images/LogoLoader.png', url: null },
    { name: 'Partner Slot 07', logo: './assets/images/LogoLoader.png', url: null },
    { name: 'Partner Slot 08', logo: './assets/images/LogoLoader.png', url: null },
  ],

  /**
   * DIGITAL PRODUCTS
   * Add new objects to this array to expand the Digital Products shelf automatically.
   */
  products: [
    {
      index: '01',
      badge: 'Featured Release',
      format: '4K Desktop & Mobile Pack',
      title: 'Wallpapers Pack — DO MORE',
      image: './assets/images/digitals-1.jpg',
      alt: 'Wallpapers Pack — DO MORE preview showcase',
      description:
        'A curated collection of motivational and abstract wallpapers designed to inspire creativity, productivity, and focus.',
      features: [
        {
          label: 'Unique Designs',
          detail: 'Motivational and abstract wallpapers.',
        },
        {
          label: 'High Resolution',
          detail: 'Perfect for desktops and mobile devices.',
        },
        {
          label: 'Minimal & Inspiring',
          detail: 'Boost your focus with sleek visuals.',
        },
      ],
      downloadUrl:
        'https://drive.google.com/drive/folders/1gRrBqsETgg7pPT7WTAi_ooHJ9ozDNqEm?usp=sharing',
      ctaLabel: 'Download Free Pack',
      featured: true,
    },
    {
      index: '02',
      badge: 'Creative Collection',
      format: 'Print-Ready Digital Posters',
      title: 'Posters Pack — Dev Series',
      image: './assets/images/digitals-2.jpg',
      alt: 'Posters Pack — Dev Series preview showcase',
      description:
        'Minimalist print-ready posters crafted for creative studios, developer desks, and modern workspaces.',
      features: [
        {
          label: 'Unique Designs',
          detail: 'Minimal coding and typography themes.',
        },
        {
          label: 'Print-Ready',
          detail: 'High resolution for studio or home decor.',
        },
        {
          label: 'Motivational',
          detail: 'Clean visuals built to inspire your workflow.',
        },
      ],
      downloadUrl:
        'https://drive.google.com/drive/folders/1sMySMO8wvH8jQ3Sg3tyBgdME5CUlgdiq?usp=sharing',
      ctaLabel: 'Download Pack',
      featured: false,
    },
  ],

  /**
   * WHY ELBESH STUDIO
   */
  strengths: [
    {
      index: '01',
      title: 'Creative Thinking',
      description:
        'We turn ordinary ideas into memorable creative concepts.',
      tag: 'Concept',
    },
    {
      index: '02',
      title: 'Strategic Approach',
      description: 'Every design and campaign has a purpose.',
      tag: 'Strategy',
    },
    {
      index: '03',
      title: 'Attention to Detail',
      description: 'We care about every detail of the final result.',
      tag: 'Craft',
    },
    {
      index: '04',
      title: 'All-in-One Solutions',
      description:
        'Design, marketing, branding, and development under one roof.',
      tag: 'Ecosystem',
    },
    {
      index: '05',
      title: 'Results-Driven Mindset',
      description:
        'We focus on creating meaningful impact for businesses.',
      tag: 'Impact',
    },
  ],
};
