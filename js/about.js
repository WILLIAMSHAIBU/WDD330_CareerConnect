/**
 * About Module - About Page Functionality
 * 
 * This module handles the about page functionality including
 * theme initialization and basic interactions.
 */

import { initializeTheme, setupThemeToggle } from './ui.js';

/**
 * Initialize about page
 */
function initializeAboutPage() {
    initializeTheme();
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        setupThemeToggle(themeToggle);
    }
}

// Initialize about page when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeAboutPage);
} else {
    initializeAboutPage();
}