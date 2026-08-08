/**
 * Favorites Module - Favorites Page Functionality
 * 
 * This module handles the favorites page including displaying saved jobs,
 * removing favorites, and managing recently viewed jobs.
 */

import { 
    getFavorites, 
    removeFavorite, 
    clearFavorites, 
    getRecentlyViewed, 
    clearRecentlyViewed,
    getFavoritesCount
} from './storage.js';
import { 
    createJobCard, 
    showLoading, 
    hideLoading, 
    showSkeletonLoading, 
    hideSkeletonLoading,
    showEmptyState,
    hideEmptyState,
    showToast,
    initializeTheme,
    setupThemeToggle,
    setupModalListeners
} from './ui.js';

// DOM Elements
const favoritesGrid = document.getElementById('favoritesGrid');
const favoritesCount = document.getElementById('favoritesCount');
const newJobsCount = document.getElementById('newJobsCount');
const clearAllFavoritesBtn = document.getElementById('clearAllFavorites');
const emptyState = document.getElementById('emptyState');
const recentlyViewed = document.getElementById('recentlyViewed');
const recentEmptyState = document.getElementById('recentEmptyState');
const clearHistoryBtn = document.getElementById('clearHistory');

/**
 * Initialize favorites page
 */
function initializeFavoritesPage() {
    initializeTheme();
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        setupThemeToggle(themeToggle);
    }
    setupEventListeners();
    setupModalListeners();
    loadFavorites();
    loadRecentlyViewed();
    updateStats();
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    clearAllFavoritesBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all favorites?')) {
            clearFavorites();
            loadFavorites();
            updateStats();
            showToast('All favorites cleared', 'info');
        }
    });
    
    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener('click', () => {
            clearRecentlyViewed();
            loadRecentlyViewed();
            showToast('History cleared', 'info');
        });
    }
}

/**
 * Load favorites
 */
async function loadFavorites() {
    showLoading();
    showSkeletonLoading(favoritesGrid, 3);
    
    try {
        // Simulate API delay for smooth UX
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const favorites = getFavorites();
        
        hideSkeletonLoading(favoritesGrid);
        favoritesGrid.innerHTML = '';
        
        if (favorites.length === 0) {
            showEmptyState(
                favoritesGrid,
                'No saved jobs yet',
                'Start exploring and save jobs that interest you',
                'Browse Jobs',
                () => {
                    window.location.href = 'jobs.html';
                }
            );
        } else {
            hideEmptyState(favoritesGrid);
            favorites.forEach(job => {
                const jobCard = createJobCard(job, true);
                favoritesGrid.appendChild(jobCard);
            });
        }
        
        updateStats();
        
    } catch (error) {
        console.error('Error loading favorites:', error);
        hideSkeletonLoading(favoritesGrid);
        showToast('Error loading favorites', 'error');
    } finally {
        hideLoading();
    }
}

/**
 * Load recently viewed jobs
 */
async function loadRecentlyViewed() {
    try {
        const recent = getRecentlyViewed();
        recentlyViewed.innerHTML = '';
        
        if (recent.length === 0) {
            recentEmptyState.hidden = false;
        } else {
            recentEmptyState.hidden = true;
            recent.forEach(job => {
                const jobCard = createJobCard(job, true);
                recentlyViewed.appendChild(jobCard);
            });
        }
    } catch (error) {
        console.error('Error loading recently viewed:', error);
    }
}

/**
 * Update statistics
 */
function updateStats() {
    const count = getFavoritesCount();
    favoritesCount.textContent = count;
    
    // Calculate "new this week" (jobs added in last 7 days)
    const favorites = getFavorites();
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    
    const newCount = favorites.filter(job => {
        if (!job.addedAt) return false;
        const addedDate = new Date(job.addedAt);
        return addedDate > weekAgo;
    }).length;
    
    newJobsCount.textContent = newCount;
}

/**
 * Remove a favorite and refresh the list
 * @param {string} jobId - Job ID to remove
 */
function removeFavoriteAndRefresh(jobId) {
    removeFavorite(jobId);
    loadFavorites();
    showToast('Removed from favorites', 'info');
}

// Listen for custom events from bookmark buttons
document.addEventListener('favoriteRemoved', (e) => {
    if (window.location.pathname.includes('favorites.html')) {
        loadFavorites();
    }
});

document.addEventListener('favoriteAdded', (e) => {
    if (window.location.pathname.includes('favorites.html')) {
        loadFavorites();
    }
});

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeFavoritesPage);
} else {
    initializeFavoritesPage();
}
