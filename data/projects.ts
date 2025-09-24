export interface Project {
  image: string;
  title: string;
  description: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    image: 'https://i.pinimg.com/1200x/52/ea/e0/52eae01c5017d20af40a7d8a4242de18.jpg',
    title: 'AROMETH - Brand Identity',
    description: 'A complete brand identity overhaul for a luxury fragrance company, focusing on minimalist elegance and a timeless aesthetic to appeal to a sophisticated audience.',
    tags: ['Branding', 'Logo Design', 'Packaging'],
  },
  {
    image: 'https://i.pinimg.com/originals/3c/e1/8f/3ce18fc6d67c415833eb9f6f724b3185.jpg',
    title: 'TechFlow - SAAS Platform',
    description: 'Designed a complex SaaS dashboard from the ground up, prioritizing user experience through intuitive navigation, data visualization, and a clean interface.',
    tags: ['UI/UX', 'Web App', 'SaaS'],
  },
  {
    image: 'https://i.pinimg.com/1200x/3c/e3/80/3ce3801a85816ae17a63a1faf3c4f56d.jpg',
    title: 'Ember - E-commerce',
    description: 'Developed a high-conversion e-commerce platform for a fashion startup, with a focus on mobile-first design and a seamless checkout process.',
    tags: ['E-commerce', 'Web Design', 'UX Research'],
  },
  {
    image: 'https://i.pinimg.com/1200x/38/13/d4/3813d4f7db3bff39a6484534ed746850.jpg',
    title: 'Momentum - Mobile App',
    description: 'Crafted the user interface and experience for a fitness tracking mobile app, incorporating gamification elements to enhance user engagement and motivation.',
    tags: ['Mobile App', 'UI Design', 'Prototyping'],
  },
  {
    image: 'https://i.pinimg.com/1200x/97/2f/31/972f31f9b9a189563617143b977ec09c.jpg',
    title: 'Innovate Co - Startup Hub',
    description: 'A vibrant and dynamic website for a co-working space, designed to attract startups and freelancers through bold visuals and clear communication of benefits.',
    tags: ['Web Design', 'Branding', 'Content Strategy'],
  }
];
