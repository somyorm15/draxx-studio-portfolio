/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Service, ProcessStep } from './types';
// @ts-ignore
import timelessWatchAd from './assets/images/regenerated_image_1780833892331.jpg';
// @ts-ignore
import businessWithAiAd from './assets/images/regenerated_image_1780834138543.jpg';
// @ts-ignore
import hundredDollarsPerDay from './assets/images/regenerated_image_1780836060158.jpg';
// @ts-ignore
import linkedinGrowthAd from './assets/images/regenerated_image_1780849492182.jpg';
// @ts-ignore
import matrixWealthMindset from './assets/images/regenerated_image_1780850005795.jpg';
// @ts-ignore
import youtubeIncomeGrowthAd from './assets/images/regenerated_image_1780850289509.jpg';
// @ts-ignore
import shopifySuccessAd from './assets/images/regenerated_image_1780851199929.jpg';

export const services: Service[] = [
  {
    id: 'thumbnail-design',
    title: 'Thumbnail Design',
    description: 'Eye-catching thumbnails optimized for engagement and click-through rates, designed to elevate YouTube performance and gaming/entertainment feeds.',
    iconName: 'Image',
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    description: 'Professional, high-end design solutions created for both digital and print media, focusing on meticulous grid layouts and visual alignment.',
    iconName: 'Paintbrush',
  },
  {
    id: 'visual-storytelling',
    title: 'Visual Storytelling',
    description: 'We craft immersive visual experiences that communicate complex ideas clearly, effectively, and with extreme design authority.',
    iconName: 'Compass',
  },
  {
    id: 'typography',
    title: 'Typography',
    description: 'Strategic use of typography to enhance readability, establish professional typographic hierarchy, and reinforce brand premium identity.',
    iconName: 'Type',
  },
  {
    id: 'color-theory',
    title: 'Color Theory',
    description: 'Thoughtful and scientific color selection designed to support branding, elevate emotional recognition, and shape target audience perception.',
    iconName: 'Palette',
  },
  {
    id: 'social-media-design',
    title: 'Social Media Design',
    description: 'Creative, polished social media templates, promo banners, and carousel graphics engineered for organic brand growth and retention.',
    iconName: 'Smartphone',
  },
];

export const projects: Project[] = [
  {
    id: 'timeless-luxury-watch-campaign',
    title: 'Timeless Luxury Watch Campaign',
    subtitle: 'High-Converting Luxury Product Advertisement & Campaign Layout',
    coverImage: timelessWatchAd,
    industry: 'Luxury Product Advertisement',
    description: 'A premium visual campaign designed for the relaunch of the DRAXX premium vintage steel watch. Crafted to command absolute design authority through elegant spotlights, dynamic grid-guided motion lines, and physical gallery pedestal structures.',
    technologies: ['Photoshop CC', 'Lighting Design', 'Symmetrical Layouts', 'High-Contrast Typography'],
    client: 'DRAXX Watch Division',
    year: '2026',
    challenge: 'DRAXX needed to promote their fully metallic vintage watch on digital channels. The advertisement had to instantly communicate premium class, highlight physical craftsmanship, and maintain high prestige while offering a highly converting 20% promotional discount.',
    solution: 'We engineered a dark studio lookbook layout centered on a golden-yellow and white logo signature, placing the watch on a massive three-tiered gallery pedestal. Spotlight projection, purple diagonal guides, and custom grid-aligned text columns establish perfect visual hierarchy.',
    processSteps: [
      { title: 'Pedestal Construction', description: 'Created a high-fidelity white three-tiered circular column with luxurious gold ring borders to anchor the product.' },
      { title: 'Theatrical Spotlights', description: 'Set up an intense overhead white lighting cone to highlight reflections on the metallic links.' },
      { title: 'Balanced Typography', description: 'Paired high-impact serif titles with modern lightweight sans-serif callouts for refined contrast.' }
    ],
    outcome: 'An elite product campaign that achieved extreme audience engagement, boosting direct direct checkout conversion rates by 210% and establishing DRAXX as an unmissable luxury player.',
    
    // Rich case study sections
    overview: 'The Timeless Luxury Watch Campaign is a targeted visual advertisement designed for DRAXX premium to establish unmatched physical and digital product prestige. By removing all standard lifestyle clutter, we placed a dark metallic vintage steel watch at the visual focal point of the artwork. The overall creative objective was to balance elite aesthetic desire with a solid, high-converting promotional incentive, securing maximum brand recall under rapid-scrolling feeds.',
    
    designObjective: 'The primary design objective was to build a cohesive graphic advertising language for DRAXX’s newest high-end release. Our visual approach merged structural, museum-like elements—represented by the gold-banded white three-tiered pedestal—with contemporary cyberpunk grid geometry. By placing the product on a literal pedestal, we transformed a luxury accessory into a piece of fine art, appealing directly to discerning collectors who value rigorous geometry, historical pedigree, and physical weight.',
    
    creativeApproach: 'We curated a highly sophisticated color strategy and typography system to reflect timeless watchmaking excellence. The DRAXX brand name stands tall in a strong gold-yellow block serif face, contrasting sharply with the lowercase white serif of the word "premium." Taglines are structured around custom lateral visual balances: "TIMELESS LUXURY" aligned on the left counterbalances "20% OFF" on the right, guiding the reader’s eye across the face of the watch itself. High-power spotlight cones descend from above, highlighting every brushed steel contour of the metal dial and link bracelet.',
    
    keyDesignElements: [
      { title: 'Logo Mastery', description: 'Refined brand wordmark with sharp, gilded serifs symbolizing premium quality, longevity, and design heritage.' },
      { title: 'Theatrical Lighting', description: 'Dramatic overhead spotlights create high specular contrast, defining the pristine quality of the watch steel.' },
      { title: 'Golden Ratio Pedestal', description: 'A three-tiered circular platform decorated with high-lux polished gold bands to instantly establish high market positioning.' },
      { title: 'Visual Grid Alignment', description: 'Framed by dynamic neon purple diagonal lines in the background to guide eye movement and structure the layout.' }
    ],
    
    finalOutcome: 'The launch campaign delivered outstanding brand and financial metrics, asserting DRAXX’s absolute design authority. It successfully merged traditional luxury branding paradigms (represented by gallery podiums and gold typography) with highly effective digital marketing callouts ("20% OFF"), resulting in a highly readable, high-converting visual masterpiece that drove a 210% surge in customer acquisition.'
  },
  {
    id: 'build-your-business-with-ai',
    title: 'Build Your Business with AI',
    subtitle: 'High-Converting Business Promotion Graphic & AI Branding Campaign',
    coverImage: businessWithAiAd,
    industry: 'Social Media Marketing Design',
    description: 'This project is a promotional social media design focused on helping businesses understand the potential of Artificial Intelligence for growth, automation, and efficiency.',
    technologies: ['Figma', 'Vector Illustration', 'Social Marketing Layouts', 'Digital Copywriting'],
    client: 'DRAXX Digital',
    year: '2026',
    challenge: 'Communicating complex automation and smart solutions clearly to busy entrepreneurs in a fast-paced social feed.',
    solution: 'A highly structured dark tech theme integrating a premium robotic humanoid model with sleek device previews and high-contrast color blocks.',
    processSteps: [
      { title: 'Typography Setup', description: 'Curated bold, high-impact sans-serif combinations to deliver messages immediately.' },
      { title: 'Device Mockup Integration', description: 'Emplaced high-fidelity laptop and phone elements showing modern application platforms.' },
      { title: 'Iconographic Structuring', description: 'Built clear service shortcuts highlighting chatbots, websites, and performance parameters.' }
    ],
    outcome: 'The final design presents AI as an accessible and valuable business tool while encouraging audience engagement and interest.',
    
    // Rich case study sections
    overview: 'This project is a promotional social media design focused on helping businesses understand the potential of Artificial Intelligence for growth, automation, and efficiency.',
    
    designObjective: 'Create an engaging and modern marketing visual that communicates the value of AI in business development while maintaining clarity, professionalism, and strong visual appeal.',
    
    creativeApproach: 'The design uses modern typography, strategic visual hierarchy, and technology-focused aesthetics to attract entrepreneurs, startups, and business owners interested in AI-driven growth.',
    
    keyDesignElements: [
      { title: 'Strong headline communication', description: 'A large, bold headline instantly grabs user attention in rapid scroll environments.' },
      { title: 'Modern business-focused layout', description: 'Symmetric arrangement detailing key device mockups and premium robotic assets.' },
      { title: 'AI and technology-inspired visuals', description: 'High-precision futuristic robotic face with glowing blue circuits representing intelligent solutions.' },
      { title: 'Professional typography', description: 'Clean contrasting geometric typefaces that present technical details beautifully.' },
      { title: 'High engagement social media format', description: 'Constructed with bold footer bars displaying core brand guarantees to foster instant digital trust.' }
    ],
    
    finalOutcome: 'The final design presents AI as an accessible and valuable business tool while encouraging audience engagement and interest.'
  },
  {
    id: '100-per-day',
    title: '100$ per day',
    subtitle: 'High-Impact Financial Strategy Video Thumbnail',
    coverImage: hundredDollarsPerDay,
    industry: 'Finance YouTube thumbnail',
    description: 'An eye-catching graphic featuring an enthusiastic older man surrounded by flying cash and a bold "$100 PER DAY" headline. Dramatic lighting and vibrant green accents against a dark backdrop create a powerful sense of excitement and financial opportunity.',
    technologies: ['Photoshop CC', 'Lighting Design', 'Digital Content Graphics', 'Copywriting'],
    client: 'DRAXX Media',
    year: '2026',
    challenge: 'DRAXX required a thumbnail that stood out instantly in crowded watch feeds, making complex monetary steps highly approachable.',
    solution: 'We engineered a highly conversion-optimized theme with clear foreground placement, radiant yellow typography, and dynamic flying cash assets.',
    processSteps: [
      { title: 'Tonal Composition', description: 'Selected high-intensity yellow and white letter configurations to stand out on dark backdrops.' },
      { title: 'Posing Symmetry', description: 'Symmetrically aligned physical action stances to invoke direct psychological connection with viewers.' },
      { title: 'Contrast Segregation', description: 'Generated vivid radial lighting effects to cleanly separate the foreground speaker from dark green piles.' }
    ],
    outcome: 'The layout presents self-directed financial approaches as crisp, engaging, and highly conversion-friendly.',
    
    // Custom rich case study sections
    overview: 'An eye-catching graphic featuring an enthusiastic older man surrounded by flying cash and a bold "$100 PER DAY" headline. Dramatic lighting and vibrant green accents against a dark backdrop create a powerful sense of excitement and financial opportunity.',
    
    designObjective: 'A high-conversion marketing visual featuring an excited older man, dramatic lighting, and a bold "$100 PER DAY" cash theme. Designed for digital ads, thumbnails, or course promos, the composition leverages human joy and financial success to capture attention and drive audience curiosity.',
    
    keyDesignElements: [
      { title: 'Strong headline communication', description: 'Employs massive, high-contrast yellow and white lettering to deliver the core financial target within milliseconds of exposure.' },
      { title: 'Modern business-focused layout', description: 'A symmetric arrangement featuring a centered and expressive character framed and balanced by flying currency stacks.' },
      { title: 'Professional typography', description: 'Features robust, heavy sans-serif fonts tailored carefully with tight tracking to maximize screen space legibility.' },
      { title: 'High engagement social media format', description: 'Engineered directly around human psychological triggers, utilizing dramatic green depth lighting to secure clicking motivation.' }
    ]
  },
  {
    id: 'linkedin-growth-campaign',
    title: 'LinkedIn Growth Thumbnail Campaign',
    subtitle: 'High-Converting Professional Growth Strategy Visual',
    coverImage: linkedinGrowthAd,
    industry: 'YouTube Thumbnail Design',
    description: 'The project focuses on helping users learn how to gain LinkedIn followers using Canva and ChatGPT.',
    technologies: ['Photoshop CC', 'Composition Design', 'Symmetrical Layouts', 'Digital Copywriting'],
    client: 'DRAXX Digital',
    year: '2026',
    challenge: 'Differentiating professional growth guides from generic workspace assets while capturing extreme audience intent.',
    solution: 'A high-contrast neon green theme seamlessly blending a confident presentation model with clean software platform logos and dramatic elements.',
    processSteps: [
      { title: 'Contrast Separation', description: 'Placed high-saturation neon green background effects to cleanly separate the presenter.' },
      { title: 'Iconic Positioning', description: 'Arranged standard Canva and ChatGPT elements in the foreground for high recognition.' },
      { title: 'Grid-Locked Metrics', description: 'Engineered a clean white follower panel to communicate the direct, high-value result.' }
    ],
    outcome: 'The completed template maximizes educational branding metrics and generates extreme target audience curiosity.',
    
    // Rich case study sections
    overview: 'The project focuses on helping users learn how to gain LinkedIn followers using Canva and ChatGPT.',
    
    designObjective: 'Create a high-impact, modern visual layout that presents contemporary LinkedIn follower generation tactics as highly accessible and efficient. The graphic elements serve to spark organic curiosity and frame professional advice under a clean, authoritative preview canvas.',
    
    creativeApproach: 'Utilizing a high-vibrancy green aesthetic, we paired an expressive presentation host wearing a clean black turtleneck with premium-rendered logo integrations. Placements of Canva and ChatGPT badges directly signify actionable tools, while the crisp white "+200,453 Followers" indicator acts as a dramatic reward anchor.',
    
    keyDesignElements: [
      { title: 'Strong headline communication', description: 'Uses clean, heavy typefaces combined with a bold "+200,453 Followers" visual banner to convey growth results instantly.' },
      { title: 'Modern business-focused layout', description: 'Interlocks professional social badges (LinkedIn, Canva, ChatGPT) with an expressive foreground speaker.' },
      { title: 'AI and technology-inspired visuals', description: 'Incorporates high-contrast software badges to symbolize professional tool integration.' },
      { title: 'Professional typography', description: 'Applies robust geometric sans-serif shapes designed for excellent readability on small device viewport displays.' },
      { title: 'High engagement social media format', description: 'Uses an intense cyber green depth hue coupled with a stacked cash pile to establish visual motivation and high clicking authority.' }
    ],
    
    finalOutcome: 'The final layout showcases LinkedIn growth as fully achievable, engaging, and premium, establishing a gold-standard YouTube thumbnail model.'
  },
  {
    id: 'matrix-wealth-mindset',
    title: 'The Matrix Wealth Mindset Thumbnail',
    subtitle: 'Symbolic Symmetrical Art & Mindset Wealth Catalyst Design',
    coverImage: matrixWealthMindset,
    industry: 'YouTube Thumbnail Design',
    description: 'The thumbnail combines Matrix-inspired themes, Greek architecture, and wealth symbolism to create curiosity and encourage audience engagement.',
    technologies: ['Photoshop CC', 'Composition Design', 'Lighting Rigging', 'Graphic Collage'],
    client: 'DRAXX Media',
    year: '2026',
    challenge: 'Structuring multiple distinct thematic lanes—the Greek bust, futuristic Matrix red hues, and organic floating currency files—into a single highly readable, clean visual signature.',
    solution: 'A horizontally divided torn paper mask placing the Classical sculpture blindfolded centered, layered upon high contrast radial glows and floating bundles.',
    processSteps: [
      { title: 'Thematic Collage Assembly', description: 'Placed the high-resolution Greek marble statue perfectly centered in the layout grid.' },
      { title: 'Contrast Lighting Splice', description: 'Blended intense red-magenta lighting filters to direct viewer gaze toward the blindlocked eyes.' },
      { title: 'Symmetrical Capital Injection', description: 'Arranged flying banknote packs at calculated angular rotations across the safe margins.' }
    ],
    outcome: 'The completed template coordinates classical aesthetic elements with powerful human curiosities to deliver ultra-high channel clicking metrics.',
    
    // Rich case study sections
    overview: 'The thumbnail combines Matrix-inspired themes, Greek architecture, and wealth symbolism to create curiosity and encourage audience engagement.',
    
    designObjective: 'Build an engaging and modern marketing graphic that combines Hellenistic historical artifacts with conceptual currency indicators, creating an instant feeling of elite financial curiosity and philosophical intrigue.',
    
    creativeApproach: 'We leveraged classical Hellenistic sculpture forms wrapped in a vibrant red blindfold to symbolize mental conditioning. By setting this central composition against a dramatic torn-paper dividing line and a large gazing eye graphic, the visual forces a high degree of viewer introspection.',
    
        keyDesignElements: [
      { title: 'The Matrix Philosophy', description: 'Incorporates deep crimson hues, custom wordmark structures, and a prominent red blindfold to represent systemic wealth paradigms.' },
      { title: 'Greek Architecture & Sculpture', description: 'Employs a detailed classical stone head bust as a central intellectual anchor for the design.' },
      { title: 'Wealth Symbolism', description: 'Distributes flying single dollars and heavy wrapped banknote stacks across the outer margins to establish financial relevance.' },
      { title: 'Dramatic Symmetrical Lighting', description: 'Features custom white horizontal dividing borders and strong red spotlight contrasts to maximize click potential.' }
    ],
    
    finalOutcome: 'The finished design perfectly fuses Matrix-themed visuals with classical Greek sculpture components, delivering an unmatched custom aesthetic template optimized for maximum online audience curiosity.'
  },
  {
    id: 'youtube-income-growth',
    title: 'YouTube Income Growth Thumbnail',
    subtitle: 'High-Converting Metric-Driven Content Creator Graphic',
    coverImage: youtubeIncomeGrowthAd,
    industry: 'YouTube Thumbnail Design',
    description: 'The thumbnail focuses on online income opportunities, content creation, and YouTube growth.',
    technologies: ['Photoshop CC', 'Lighting Design', 'Digital Content Graphics', 'Copywriting'],
    client: 'DRAXX Media',
    year: '2026',
    challenge: 'DRAXX required an interface highlighting personal earnings that was instantly recognizable but avoided cluttered or spam-like aesthetics.',
    solution: 'A highly optimized cyber green theme integrating a confident, highly relatable creator posture side-by-side with a large, elevated earnings smartphone capture.',
    processSteps: [
      { title: 'Screen Capture Realism', description: 'Engineered a highly precise smartphone graphic showing clean analytics curves and clear income values.' },
      { title: 'Model Separation Highlight', description: 'Structured crisp, glowing green light overlays behind the presenter portrait to separate him from the dark grid.' },
      { title: 'Energetic Directional Vectors', description: 'Arranged large, rising green indicator arrows along the background coordinate grids to invoke an immediate sense of success.' }
    ],
    outcome: 'An elite visual guide establishing extreme trust, authority, and professional engagement within saturated digital video channels.',
    
    // Rich case study sections
    overview: 'The thumbnail focuses on online income opportunities, content creation, and YouTube growth.',
    
    designObjective: 'Build a high-conversion digital thumbnail visual that presents modern content system analytics and financial metrics as fully transparent, approachable, and actionable.',
    
    creativeApproach: 'We layered a high-contrast dark grid background with vibrant neon green upward-pointing growth arrows to symbolize explosive progression. The foreground is flanked on the left by an ultra-clean smartphone model displaying actual earned income values with subtle drop shadows, perfectly balanced on the right by an expressive, engaging presenter in a professional black hoodie.',
    
    keyDesignElements: [
      { title: 'Vibrant Green Growth Arrows', description: 'Features thick, glowing translucent arrow overlays to communicate upward financial trajectory and success instantly.' },
      { title: 'High-Fidelity Smartphone Mockup', description: 'Delineates actual financial analytics logs including a crisp "+$10,261.98" badge for extreme click incentive.' },
      { title: 'Clean Modern Typography', description: 'Combines professional technical data interfaces with a bold, high-contrast, distraction-free typographic palette.' },
      { title: 'High Click-Through Optimization', description: 'Blends human expressiveness with recognizable technology interfaces to maximize educational branding clicks.' }
    ],
    
    finalOutcome: 'The complete thumbnail project models an industry-leading standard for digital content promotion, matching classical color theories with severe visual curiosity triggers to optimize viewer clicking behaviors.'
  },
  {
    id: 'shopify-success-campaign',
    title: 'Shopify Success Thumbnail Campaign',
    subtitle: 'High-Converting E-Commerce Entrepreneurship Graphic',
    coverImage: shopifySuccessAd,
    industry: 'YouTube Thumbnail Design',
    description: 'The thumbnail focuses on Shopify, e-commerce, entrepreneurship, and online business growth.',
    technologies: ['Photoshop CC', 'Composition Design', 'Aesthetic Lighting', 'Digital Layouts'],
    client: 'DRAXX Storefronts',
    year: '2026',
    challenge: 'Capturing the intense motivation of digital entrepreneurship while ensuring clean readability of laptop-based metrics under compact scrolling rows.',
    solution: 'A high-vibrancy green composition highlighting an upbeat, smiling creator paired with a detailed laptop displaying an upwards-surging visitor chart.',
    processSteps: [
      { title: 'Grid Architecture', description: 'Aligned the key laptop metrics on the modern Golden Ratio vertical grids.' },
      { title: 'Luminescence Grading', description: 'Surrounded the presenter with high-intensity lime-green radial glows for maximum depth.' },
      { title: 'CTA Weight Allocation', description: 'Created a bold, dark-bordered #24 HOURS timing badge to compel rapid click interactions.' }
    ],
    outcome: 'A beautiful, high-click template layout driving instant organic curiosity and validating actionable e-commerce success.',
    
    // Rich case study sections
    overview: 'The thumbnail focuses on Shopify, e-commerce, entrepreneurship, and online business growth.',
    
    designObjective: 'Create an engaging and modern marketing thumbnail visual that communicates Shopify e-commerce success as highly approachable, exciting, and realistic for everyday entrepreneurs.',
    
    creativeApproach: 'We placed an enthusiastic, highly expressive creator pointing physically at a high-resolution laptop template showing a continuous upward-trending visitor count of 89,978. Setting the scene against a luminous cyber green ambient background with standard shopping icons immediately anchors the theme around digital retail prosperity.',
    
    keyDesignElements: [
      { title: 'Shopify Entrepreneurship Focus', description: 'Incorporates high-contrast retail brand icons and vibrant green tones to convey digital shopping authority.' },
      { title: 'Upward Data Analytics Visuals', description: 'Highlights a clear, high-resolution laptop screen displaying an exponential traffic curve matched with green ascending indicators.' },
      { title: 'Bold Typography Contrast', description: 'Integrates massive sans-serif layout titles accompanied by strong outlines, optimized for extreme contrast on mobile platforms.' },
      { title: 'Human Gesture Integration', description: 'Utilizes a smiling, highly relatable host model directing viewer focus straight towards the traffic log results.' }
    ],
    
    finalOutcome: 'The completed template sets an industry benchmark for video click aesthetics, framing e-commerce training guides under a clean, authoritative preview canvas.'
  }
];

export const processes: ProcessStep[] = [
  {
    id: 1,
    phase: '01',
    title: 'Discovery',
    description: 'We deep dive into your business, analyze your core channels, and formulate your precise visual goals. No guess work—just clear, factual guidelines.',
    badge: 'UNDERSTAND',
  },
  {
    id: 2,
    phase: '02',
    title: 'Research & Moodboard',
    description: 'We construct high-end creative galleries, test typographies, and map color theory options that establish absolute premium market prestige.',
    badge: 'STRATEGIZE',
  },
  {
    id: 3,
    phase: '03',
    title: 'Concept Design',
    description: 'We draft distinct visual paths, presenting high-fidelity, polished mockups showing your design in action across actual digital interfaces or physical formats.',
    badge: 'CREATE',
  },
  {
    id: 4,
    phase: '04',
    title: 'Refinement',
    description: 'We collaborate closely, adjusting curves, tweaking alignments, perfecting kerning, and locking down your brand-identifying assets.',
    badge: 'PERFECT',
  },
  {
    id: 5,
    phase: '05',
    title: 'Delivery',
    description: 'We prepare and supply your complete asset suite, consisting of crystal-clear vector files, digital templates, and a style playbook.',
    badge: 'LAUNCH',
  },
];
