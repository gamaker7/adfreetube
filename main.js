// AdFreeTube - Main JavaScript File
class AdFreeTube {
    constructor() {
        this.currentVideo = null;
        this.videoHistory = this.loadHistory();
        this.init();
    }

    init() {
        this.bindEvents();
        this.displayRecentVideos();
        this.initAnimations();
    }

    bindEvents() {
        // URL input and watch button
        const urlInput = document.getElementById('youtube-url');
        const watchBtn = document.getElementById('watch-btn');
        
        watchBtn.addEventListener('click', () => this.processURL());
        urlInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.processURL();
            }
        });

        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('translate-x-full');
        });

        // Clear history button
        const clearHistoryBtn = document.getElementById('clear-history');
        if (clearHistoryBtn) {
            clearHistoryBtn.addEventListener('click', () => this.clearHistory());
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                mobileMenu.classList.add('translate-x-full');
            }
        });
    }

    initAnimations() {
        // Animate elements on page load
        anime({
            targets: '.fade-in',
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 800,
            delay: anime.stagger(200),
            easing: 'easeOutQuart'
        });

        // Button hover animations
        const buttons = document.querySelectorAll('.hover-scale');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                anime({
                    targets: button,
                    scale: 1.05,
                    duration: 300,
                    easing: 'easeOutQuart'
                });
            });

            button.addEventListener('mouseleave', () => {
                anime({
                    targets: button,
                    scale: 1,
                    duration: 300,
                    easing: 'easeOutQuart'
                });
            });
        });
    }

    extractVideoID(url) {
        // Comprehensive regex patterns for different YouTube URL formats
        const patterns = [
            // Standard youtube.com/watch?v=VIDEO_ID
            /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
            // youtube.com/shorts/VIDEO_ID
            /youtube\.com\/shorts\/([^&\n?#]+)/,
            // youtube.com/live/VIDEO_ID
            /youtube\.com\/live\/([^&\n?#]+)/,
            // Mobile m.youtube.com
            /m\.youtube\.com\/watch\?v=([^&\n?#]+)/
        ];

        for (const pattern of patterns) {
            const match = url.match(pattern);
            if (match && match[1]) {
                return match[1];
            }
        }
        
        return null;
    }

    validateYouTubeURL(url) {
        // Basic URL validation
        if (!url || typeof url !== 'string') {
            return false;
        }

        // Check if it's a valid YouTube URL
        const youtubeDomains = [
            'youtube.com',
            'www.youtube.com',
            'm.youtube.com',
            'youtu.be',
            'www.youtu.be'
        ];

        try {
            const urlObj = new URL(url);
            return youtubeDomains.some(domain => 
                urlObj.hostname === domain || urlObj.hostname.endsWith('.' + domain)
            );
        } catch (error) {
            return false;
        }
    }

    async processURL() {
        const urlInput = document.getElementById('youtube-url');
        const url = urlInput.value.trim();
        
        if (!url) {
            this.showError('Please enter a YouTube URL');
            return;
        }

        if (!this.validateYouTubeURL(url)) {
            this.showError('Please enter a valid YouTube URL');
            return;
        }

        const videoId = this.extractVideoID(url);
        if (!videoId) {
            this.showError('Could not extract video ID from URL');
            return;
        }

        // Show loading state
        this.showLoading();
        
        try {
            // Get video information
            const videoInfo = await this.getVideoInfo(videoId);
            
            // Load the video
            this.loadVideo(videoId, videoInfo);
            
            // Add to history
            this.addToHistory(videoId, videoInfo);
            
            // Show video section
            this.showVideoSection();
            
        } catch (error) {
            console.error('Error loading video:', error);
            this.showError('Failed to load video. Please check the URL and try again.');
        }
    }

    async getVideoInfo(videoId) {
        // This would normally call the YouTube API, but for now we'll use placeholder data
        // In a real implementation, you'd use the YouTube Data API
        return {
            title: 'Loading...',
            channel: 'Unknown Channel',
            description: 'Video description will appear here...',
            duration: '0:00',
            views: '0 views',
            thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
        };
    }

    loadVideo(videoId, videoInfo) {
        const playerContainer = document.getElementById('video-player');
        const videoSection = document.getElementById('video-section');
        
        // Create ad-free embed URL
        const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?` +
            'modestbranding=1&' +
            'rel=0&' +
            'playsinline=1&' +
            'fs=1&' +
            'autoplay=1&' +
            'controls=1&' +
            'disablekb=1&' +
            'showinfo=0';

        // Create iframe
        const iframe = document.createElement('iframe');
        iframe.src = embedUrl;
        iframe.width = '100%';
        iframe.height = '100%';
        iframe.frameBorder = '0';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
        iframe.className = 'rounded-lg';

        // Clear loading spinner and add iframe
        playerContainer.innerHTML = '';
        playerContainer.appendChild(iframe);

        // Update video info
        this.updateVideoInfo(videoInfo);
        
        // Store current video
        this.currentVideo = { id: videoId, info: videoInfo };
    }

    updateVideoInfo(videoInfo) {
        const videoInfoSection = document.getElementById('video-info');
        const videoTitle = document.getElementById('video-title');
        const videoChannel = document.getElementById('video-channel');
        const videoViews = document.getElementById('video-views');
        const videoDuration = document.getElementById('video-duration');
        const videoDescription = document.getElementById('video-description');

        videoTitle.textContent = videoInfo.title || 'Unknown Title';
        videoChannel.textContent = videoInfo.channel || 'Unknown Channel';
        videoViews.textContent = videoInfo.views || '0 views';
        videoDuration.textContent = videoInfo.duration || '0:00';
        videoDescription.textContent = videoInfo.description || 'No description available';

        videoInfoSection.classList.remove('hidden');
    }

    showVideoSection() {
        const videoSection = document.getElementById('video-section');
        videoSection.classList.remove('hidden');
        
        // Smooth scroll to video section
        videoSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });

        // Animate video section appearance
        anime({
            targets: '#video-section',
            opacity: [0, 1],
            translateY: [50, 0],
            duration: 600,
            easing: 'easeOutQuart'
        });
    }

    showLoading() {
        const playerContainer = document.getElementById('video-player');
        playerContainer.innerHTML = '<div class="loading-spinner"></div>';
    }

    showError(message) {
        // Create error notification
        const errorDiv = document.createElement('div');
        errorDiv.className = 'fixed top-20 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
        errorDiv.textContent = message;
        
        document.body.appendChild(errorDiv);
        
        // Animate in
        anime({
            targets: errorDiv,
            translateX: [300, 0],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuart'
        });
        
        // Remove after 5 seconds
        setTimeout(() => {
            anime({
                targets: errorDiv,
                translateX: [0, 300],
                opacity: [1, 0],
                duration: 300,
                easing: 'easeInQuart',
                complete: () => {
                    document.body.removeChild(errorDiv);
                }
            });
        }, 5000);
    }

    addToHistory(videoId, videoInfo) {
        const video = {
            id: videoId,
            title: videoInfo.title || 'Unknown Title',
            thumbnail: videoInfo.thumbnail || `https://img.youtube.com/vi/${videoId}/default.jpg`,
            timestamp: Date.now()
        };

        // Remove if already exists
        this.videoHistory = this.videoHistory.filter(v => v.id !== videoId);
        
        // Add to beginning
        this.videoHistory.unshift(video);
        
        // Keep only last 10 videos
        this.videoHistory = this.videoHistory.slice(0, 10);
        
        // Save to localStorage
        this.saveHistory();
        
        // Update display
        this.displayRecentVideos();
    }

    displayRecentVideos() {
        const container = document.getElementById('recent-videos');
        if (!container) return;

        if (this.videoHistory.length === 0) {
            container.innerHTML = '<p class="text-text-secondary text-sm">No recent videos</p>';
            return;
        }

        container.innerHTML = this.videoHistory.map(video => `
            <div class="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary-bg cursor-pointer transition-colors" 
                 onclick="adFreeTube.playVideo('${video.id}')">
                <img src="${video.thumbnail}" alt="${video.title}" class="w-16 h-12 object-cover rounded">
                <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium truncate">${video.title}</p>
                    <p class="text-xs text-text-secondary">${new Date(video.timestamp).toLocaleDateString()}</p>
                </div>
            </div>
        `).join('');
    }

    playVideo(videoId) {
        const urlInput = document.getElementById('youtube-url');
        urlInput.value = `https://www.youtube.com/watch?v=${videoId}`;
        this.processURL();
    }

    clearHistory() {
        this.videoHistory = [];
        this.saveHistory();
        this.displayRecentVideos();
        
        // Show confirmation
        const notification = document.createElement('div');
        notification.className = 'fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
        notification.textContent = 'History cleared successfully';
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 3000);
    }

    loadHistory() {
        try {
            const history = localStorage.getItem('adFreeTube_history');
            return history ? JSON.parse(history) : [];
        } catch (error) {
            console.error('Error loading history:', error);
            return [];
        }
    }

    saveHistory() {
        try {
            localStorage.setItem('adFreeTube_history', JSON.stringify(this.videoHistory));
        } catch (error) {
            console.error('Error saving history:', error);
        }
    }
}

// Initialize the application
let adFreeTube;

document.addEventListener('DOMContentLoaded', () => {
    adFreeTube = new AdFreeTube();
});

// Utility functions for global access
window.adFreeTube = adFreeTube;