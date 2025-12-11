# YouTube Ad-Free Player - Project Outline

## File Structure

### HTML Pages
- **index.html** - Main video player interface
  - URL input section with validation
  - Embedded video player
  - Recent videos sidebar
  - Navigation and footer

- **about.html** - About page
  - Service explanation
  - How it works section
  - Benefits of ad-free viewing

- **help.html** - Help and troubleshooting
  - Usage instructions
  - Common issues and solutions
  - Supported URL formats

### JavaScript Files
- **main.js** - Core functionality
  - YouTube URL parsing and validation
  - Video ID extraction using regex
  - Embedded player initialization
  - History management (localStorage)
  - UI interactions and animations

### Resources Directory
- **hero-image.png** - Main hero image for landing
- **logo.png** - Website logo
- **particle-bg.js** - Background particle effects using p5.js

## Page Sections

### Index.html Components
1. **Navigation Bar**
   - Logo and site title
   - Navigation links (Home, About, Help)
   - Mobile menu toggle

2. **Hero Section**
   - Hero image background
   - Main heading with gradient text
   - URL input field with submit button
   - Quick start instructions

3. **Video Player Section**
   - Embedded YouTube player (ad-free)
   - Video information display
   - Player controls overlay
   - Loading states

4. **Recent Videos Sidebar**
   - List of previously watched videos
   - Thumbnail and title for each video
   - Clear history button
   - Collapsible on mobile

5. **Features Section**
   - Key benefits of the service
   - How it works explanation
   - Supported features list

6. **Footer**
   - Copyright information
   - Simple, clean styling

### About.html Components
1. **Navigation Bar** (same as index)
2. **About Content**
   - Service mission and purpose
   - Technical explanation
   - Privacy and terms information
3. **Footer** (same as index)

### Help.html Components
1. **Navigation Bar** (same as index)
2. **Help Content**
   - Step-by-step usage guide
   - Troubleshooting common issues
   - Supported URL formats
   - FAQ section
3. **Footer** (same as index)

## Technical Implementation

### URL Processing
- Support multiple YouTube URL formats:
  - https://www.youtube.com/watch?v=VIDEO_ID
  - https://youtu.be/VIDEO_ID
  - https://www.youtube.com/shorts/VIDEO_ID
  - https://www.youtube.com/live/VIDEO_ID
- Extract 11-character video ID using regex
- Validate URL format before processing

### Video Embedding
- Use youtube-nocookie.com domain for ad-free playback
- Embed parameters for optimal user experience:
  - modestbranding=1
  - rel=0
  - playsinline=1
  - fs=1 (fullscreen enabled)

### History Management
- Store recent videos in localStorage
- Save video ID, title, and thumbnail
- Limit to last 10 videos
- Provide clear history functionality

### Responsive Design
- Mobile-first approach
- CSS Grid and Flexbox layouts
- Collapsible sidebar for mobile
- Touch-friendly controls

### Visual Effects
- Particle background using p5.js
- Smooth animations with Anime.js
- Hover effects on interactive elements
- Loading states and transitions