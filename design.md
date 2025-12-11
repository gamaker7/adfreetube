# YouTube Ad-Free Player - Design Style Guide

## Design Philosophy

### Color Palette
- **Primary Background**: Deep charcoal (#1a1a1a) for main background
- **Secondary Background**: Dark gray (#2d2d2d) for cards and panels
- **Accent Color**: Soft coral (#ff6b6b) for buttons and highlights
- **Text Primary**: Pure white (#ffffff) for headings and important text
- **Text Secondary**: Light gray (#b0b0b0) for secondary information
- **Border Color**: Subtle gray (#404040) for dividers and borders

### Typography
- **Primary Font**: "Inter" - Modern, clean sans-serif for all text
- **Heading Sizes**: 
  - H1: 2.5rem (40px) - Main page title
  - H2: 2rem (32px) - Section headers
  - H3: 1.5rem (24px) - Subsection titles
- **Body Text**: 1rem (16px) for regular content
- **Small Text**: 0.875rem (14px) for metadata and captions

### Visual Language
- **Minimalist Approach**: Clean, uncluttered interface focusing on functionality
- **Subtle Shadows**: Soft drop shadows (0 4px 12px rgba(0,0,0,0.3)) for depth
- **Rounded Corners**: 8px border radius for modern, friendly appearance
- **Consistent Spacing**: 16px base unit for margins and padding
- **High Contrast**: Ensure 4.5:1 contrast ratio for accessibility

## Visual Effects

### Used Libraries
- **Anime.js**: For smooth micro-interactions and button animations
- **Shader-park**: For subtle background visual effects
- **p5.js**: For creative coding elements and visual enhancements
- **ECharts.js**: For any data visualization needs

### Animation Effects
- **Button Hover**: Subtle scale (1.05x) and shadow increase
- **Input Focus**: Smooth border color transition and glow effect
- **Video Load**: Fade-in animation with slight scale effect
- **Sidebar Toggle**: Smooth slide animation with easing

### Background Effects
- **Subtle Particle System**: Using p5.js for floating particles in background
- **Gradient Overlay**: Soft radial gradient from center to edges
- **Noise Texture**: Very subtle noise texture for visual interest

### Interactive Elements
- **URL Input Field**: Large, prominent with focus states
- **Play Button**: Custom styled with hover animations
- **Video Player**: Clean iframe with custom overlay controls
- **History Items**: Hover effects with background color change

### Header Effect
- **Fixed Navigation**: Stays at top with backdrop blur effect
- **Logo Animation**: Subtle glow pulse effect on the logo
- **Navigation Links**: Smooth underline animation on hover

### Responsive Design
- **Mobile First**: Optimized for mobile devices
- **Adaptive Layout**: CSS Grid and Flexbox for responsive behavior
- **Touch Friendly**: Larger touch targets for mobile users
- **Collapsible Elements**: Sidebar collapses on smaller screens

### Accessibility Features
- **Focus Indicators**: Clear focus rings for keyboard navigation
- **High Contrast Mode**: Alternative color scheme option
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Reduced Motion**: Respects user's motion preferences

### Component Styling
- **Cards**: Dark background with subtle border and shadow
- **Buttons**: Coral accent color with white text and hover states
- **Forms**: Clean input styling with validation states
- **Video Player**: Custom styled iframe with loading states
- **Sidebar**: Collapsible panel with smooth animations