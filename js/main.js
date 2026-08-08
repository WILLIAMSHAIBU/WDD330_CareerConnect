/**
 * Main Module - Home Page Entry Point
 * 
 * This module handles the home page functionality including loading
 * featured jobs, recent jobs, search form, and quick filters.
 */

import { fetchJobs } from './api.js';
import { addSearchHistory, getSearchHistory, initializeStorage } from './storage.js';
import { 
    createJobCard, 
    showLoading, 
    hideLoading, 
    showSkeletonLoading, 
    hideSkeletonLoading,
    showToast,
    debounce,
    initializeTheme,
    setupThemeToggle,
    applyTheme,
    setupModalListeners
} from './ui.js';

// DOM Elements
const searchForm = document.getElementById('searchForm');
const searchKeyword = document.getElementById('searchKeyword');
const searchLocation = document.getElementById('searchLocation');
const searchSuggestions = document.getElementById('searchSuggestions');
const featuredJobs = document.getElementById('featuredJobs');
const recentJobs = document.getElementById('recentJobs');
const filterChips = document.querySelectorAll('.filter-chip');

// State
let currentFilters = [];

/**
 * Initialize home page
 */
function initializeHomePage() {
    initializeStorage();
    initializeTheme();
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        setupThemeToggle(themeToggle);
    }
    setupSearchForm();
    setupQuickFilters();
    setupSearchSuggestions();
    setupModalListeners();
    
    // Load initial jobs
    loadFeaturedJobs();
    loadRecentJobs();
}

/**
 * Setup search form
 */
function setupSearchForm() {
    searchForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const keyword = searchKeyword.value.trim();
        const location = searchLocation.value.trim();
        
        if (!keyword && !location) {
            showToast('Please enter a search term or location', 'info');
            return;
        }
        
        // Save to search history
        addSearchHistory({ keyword, location });
        
        // Navigate to jobs page with search parameters
        const params = new URLSearchParams();
        if (keyword) params.append('keyword', keyword);
        if (location) params.append('location', location);
        
        // Store search parameters for jobs page
        sessionStorage.setItem('searchParams', JSON.stringify({ keyword, location }));
        
        // Navigate to jobs page
        window.location.href = `jobs.html?${params.toString()}`;
    });
    
    // Load recent searches on focus
    searchKeyword.addEventListener('focus', () => {
        showRecentSearches();
    });
}

/**
 * Setup quick filters
 */
function setupQuickFilters() {
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const filter = chip.dataset.filter;
            
            // Toggle filter state
            const isActive = chip.getAttribute('aria-pressed') === 'true';
            chip.setAttribute('aria-pressed', !isActive);
            
            if (!isActive) {
                currentFilters.push(filter);
            } else {
                currentFilters = currentFilters.filter(f => f !== filter);
            }
            
            // Navigate to jobs page with filters
            if (currentFilters.length > 0) {
                const params = new URLSearchParams();
                params.append('employment_type', currentFilters.join(','));
                sessionStorage.setItem('searchParams', JSON.stringify({ employmentType: currentFilters.join(',') }));
                window.location.href = `jobs.html?${params.toString()}`;
            }
        });
    });
}

/**
 * Setup search suggestions
 */
function setupSearchSuggestions() {
    const debouncedSuggestions = debounce(async (query) => {
        if (query.length < 2) {
            searchSuggestions.classList.remove('active');
            return;
        }
        
        try {
            const { jobs } = await fetchJobs({ keyword: query });
            const suggestions = new Set();
            
            jobs.slice(0, 5).forEach(job => {
                if (job.title.toLowerCase().includes(query.toLowerCase())) {
                    suggestions.add(job.title);
                }
                if (job.company.toLowerCase().includes(query.toLowerCase())) {
                    suggestions.add(job.company);
                }
            });
            
            displaySuggestions(Array.from(suggestions));
        } catch (error) {
            console.error('Error fetching suggestions:', error);
        }
    }, 300);
    
    searchKeyword.addEventListener('input', (e) => {
        debouncedSuggestions(e.target.value);
    });
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', (e) => {
        if (!searchSuggestions.contains(e.target) && e.target !== searchKeyword) {
            searchSuggestions.classList.remove('active');
        }
    });
}

/**
 * Display search suggestions
 * @param {Array} suggestions - Array of suggestion strings
 */
function displaySuggestions(suggestions) {
    if (suggestions.length === 0) {
        searchSuggestions.classList.remove('active');
        return;
    }
    
    searchSuggestions.innerHTML = suggestions.map(suggestion => `
        <div class="suggestion-item" data-suggestion="${escapeHtml(suggestion)}">
            <svg class="suggestion-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="7" cy="7" r="6" stroke="currentColor" stroke-width="1.5"/>
                <path d="M11 11L14 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <span class="suggestion-text">${escapeHtml(suggestion)}</span>
        </div>
    `).join('');
    
    // Add click handlers
    searchSuggestions.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', () => {
            const suggestion = item.dataset.suggestion;
            searchKeyword.value = suggestion;
            searchSuggestions.classList.remove('active');
            searchForm.dispatchEvent(new Event('submit'));
        });
    });
    
    searchSuggestions.classList.add('active');
}

/**
 * Show recent searches
 */
function showRecentSearches() {
    const history = getSearchHistory();
    if (history.length === 0) return;
    
    const recentSearches = history.slice(0, 5).map(item => {
        const searchTerm = [item.keyword, item.location].filter(Boolean).join(' in ');
        return `
            <div class="suggestion-item" data-suggestion="${escapeHtml(item.keyword)}">
                <svg class="suggestion-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1Z" stroke="currentColor" stroke-width="1.5"/>
                    <path d="M8 5V8L10 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span class="suggestion-text">${escapeHtml(searchTerm)}</span>
            </div>
        `;
    }).join('');
    
    searchSuggestions.innerHTML = recentSearches;
    searchSuggestions.classList.add('active');
    
    // Add click handlers
    searchSuggestions.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', () => {
            const suggestion = item.dataset.suggestion;
            searchKeyword.value = suggestion;
            searchSuggestions.classList.remove('active');
            searchForm.dispatchEvent(new Event('submit'));
        });
    });
}

/**
 * Load featured jobs
 */
async function loadFeaturedJobs() {
    showLoading();
    showSkeletonLoading(featuredJobs, 3);
    
    try {
        const { jobs } = await fetchJobs();
        
        hideSkeletonLoading(featuredJobs);
        featuredJobs.innerHTML = '';
        
        // Display first 3 jobs as featured
        const featured = jobs.slice(0, 3);
        featured.forEach(job => {
            const jobCard = createJobCard(job, true);
            featuredJobs.appendChild(jobCard);
        });
        
    } catch (error) {
        console.error('Error loading featured jobs:', error);
        hideSkeletonLoading(featuredJobs);
        featuredJobs.innerHTML = '<p style="color: var(--text-tertiary); text-align: center; grid-column: 1/-1;">Error loading jobs. Please try again later.</p>';
    } finally {
        hideLoading();
    }
}

/**
 * Load recent jobs
 */
async function loadRecentJobs() {
    showSkeletonLoading(recentJobs, 3);
    
    try {
        const { jobs } = await fetchJobs();
        
        hideSkeletonLoading(recentJobs);
        recentJobs.innerHTML = '';
        
        // Display next 3 jobs as recent (skip first 3 which are featured)
        const recent = jobs.slice(3, 6);
        recent.forEach(job => {
            const jobCard = createJobCard(job, true);
            recentJobs.appendChild(jobCard);
        });
        
    } catch (error) {
        console.error('Error loading recent jobs:', error);
        hideSkeletonLoading(recentJobs);
        recentJobs.innerHTML = '<p style="color: var(--text-tertiary); text-align: center; grid-column: 1/-1;">Error loading jobs. Please try again later.</p>';
    }
}

/**
 * Escape HTML to prevent XSS
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeHomePage);
} else {
    initializeHomePage();
}
