import { PromptTemplate, ContextType } from '../types';

export const promptTemplates: Record<ContextType, PromptTemplate> = {
  ui: {
    subjects: [
      'a modern dashboard',
      'a minimalist landing page',
      'an e-commerce product card',
      'a mobile app interface',
      'a settings panel',
      'a pricing table',
      'a user profile page',
      'a navigation menu',
      'a login form',
      'a data visualization chart'
    ],
    actions: [
      'Design',
      'Create',
      'Develop',
      'Prototype',
      'Build',
      'Craft',
      'Illustrate',
      'Conceptualize'
    ],
    modifiers: [
      'with smooth animations',
      'featuring glassmorphism effects',
      'using a card-based layout',
      'with dark mode support',
      'incorporating micro-interactions',
      'with accessibility in mind',
      'following Material Design principles',
      'with a floating action button',
      'using neumorphic design',
      'with skeleton loading states'
    ],
    styles: [
      'in a vibrant color palette',
      'with soft shadows and rounded corners',
      'using a monochromatic scheme',
      'with bold typography',
      'in a minimalist style',
      'featuring gradient accents',
      'with subtle textures',
      'using a brutalist approach',
      'in a futuristic aesthetic',
      'with hand-drawn illustrations'
    ]
  },
  marketing: {
    subjects: [
      'a product launch campaign',
      'an email marketing sequence',
      'social media content',
      'a brand story',
      'a value proposition',
      'a customer testimonial showcase',
      'an influencer collaboration',
      'a seasonal promotion',
      'a referral program',
      'a webinar invitation'
    ],
    actions: [
      'Write',
      'Craft',
      'Develop',
      'Create',
      'Compose',
      'Design',
      'Generate',
      'Produce'
    ],
    modifiers: [
      'targeting millennial professionals',
      'emphasizing sustainability',
      'highlighting unique features',
      'with urgency and scarcity',
      'focusing on emotional benefits',
      'using storytelling techniques',
      'incorporating social proof',
      'addressing pain points',
      'with a conversational tone',
      'leveraging FOMO'
    ],
    styles: [
      'in a persuasive and compelling voice',
      'with data-driven insights',
      'using power words and action verbs',
      'in a friendly and approachable manner',
      'with aspirational language',
      'incorporating humor and wit',
      'in a professional and authoritative tone',
      'using sensory descriptions',
      'with clear calls-to-action',
      'in a concise and punchy format'
    ]
  },
  dev: {
    subjects: [
      'a RESTful API',
      'a microservices architecture',
      'a database schema',
      'a CI/CD pipeline',
      'a caching strategy',
      'an authentication system',
      'a real-time chat application',
      'a state management solution',
      'a testing framework',
      'a GraphQL endpoint'
    ],
    actions: [
      'Implement',
      'Design',
      'Build',
      'Architect',
      'Develop',
      'Create',
      'Optimize',
      'Refactor'
    ],
    modifiers: [
      'using TypeScript',
      'with error handling and logging',
      'following SOLID principles',
      'with comprehensive test coverage',
      'optimized for performance',
      'with security best practices',
      'using containerization',
      'with scalability in mind',
      'following clean code principles',
      'with proper documentation'
    ],
    styles: [
      'using modern JavaScript frameworks',
      'with a serverless approach',
      'following microservices patterns',
      'using functional programming paradigms',
      'with event-driven architecture',
      'leveraging cloud-native technologies',
      'using async/await patterns',
      'with dependency injection',
      'following twelve-factor app methodology',
      'using design patterns like Factory or Observer'
    ]
  },
  game: {
    subjects: [
      'a fantasy RPG character',
      'a sci-fi spaceship',
      'a puzzle game mechanic',
      'an open-world environment',
      'a boss battle sequence',
      'a skill tree system',
      'a crafting mechanism',
      'a multiplayer arena',
      'a narrative branching system',
      'an inventory interface'
    ],
    actions: [
      'Design',
      'Create',
      'Develop',
      'Conceptualize',
      'Build',
      'Craft',
      'Prototype',
      'Illustrate'
    ],
    modifiers: [
      'with unique abilities and powers',
      'featuring procedural generation',
      'with dynamic difficulty scaling',
      'incorporating player choices',
      'with physics-based interactions',
      'featuring emergent gameplay',
      'with progression systems',
      'including randomized elements',
      'with risk-reward mechanics',
      'featuring cooperative gameplay'
    ],
    styles: [
      'in a pixel art aesthetic',
      'with cel-shaded graphics',
      'using a dark and atmospheric theme',
      'in a colorful and whimsical style',
      'with realistic graphics',
      'inspired by retro games',
      'in a low-poly art style',
      'with hand-painted textures',
      'featuring neon cyberpunk visuals',
      'in a watercolor art style'
    ]
  }
};
