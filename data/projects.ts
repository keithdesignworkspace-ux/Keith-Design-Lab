
export interface Project {
  image: string;
  title: string;
  description: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    image: 'https://picsum.photos/seed/arometh/800/600',
    title: 'AROMETH - Brand Identity',
    description: 'A complete brand identity overhaul for a luxury fragrance company, focusing on minimalist elegance and a timeless aesthetic to appeal to a sophisticated audience.',
    tags: ['Branding', 'Logo Design', 'Packaging'],
  },
  {
    image: 'https://picsum.photos/seed/techflow/800/600',
    title: 'TechFlow - SAAS Platform',
    description: 'Designed a complex SaaS dashboard from the ground up, prioritizing user experience through intuitive navigation, data visualization, and a clean interface.',
    tags: ['UI/UX', 'Web App', 'SaaS'],
  },
  {
    image: 'https://picsum.photos/seed/ember/800/600',
    title: 'Ember - E-commerce',
    description: 'Developed a high-conversion e-commerce platform for a fashion startup, with a focus on mobile-first design and a seamless checkout process.',
    tags: ['E-commerce', 'Web Design', 'UX Research'],
  },
  {
    image: 'https://picsum.photos/seed/momentum/800/600',
    title: 'Momentum - Mobile App',
    description: 'Crafted the user interface and experience for a fitness tracking mobile app, incorporating gamification elements to enhance user engagement and motivation.',
    tags: ['Mobile App', 'UI Design', 'Prototyping'],
  },
  {
    image: 'https://picsum.photos/seed/innovate/800/600',
    title: 'Innovate Co - Startup Hub',
    description: 'A vibrant and dynamic website for a co-working space, designed to attract startups and freelancers through bold visuals and clear communication of benefits.',
    tags: ['Web Design', 'Branding', 'Content Strategy'],
  }
];