/**
 * Search Module - Job Search Functionality
 * 
 * This module handles the job search page functionality including
 * search form, filters, pagination, and results display.
 */

import { fetchJobs, getSearchSuggestions } from './api.js';
import { addSearchHistory, getSearchHistory, saveFilters, getFilters, clearFilters as clearStoredFilters } from './storage.js';
import { 
    createJobCard, 
    showLoading, 
    hideLoading, 
    showSkeletonLoading, 
    hideSkeletonLoading,
    showEmptyState,
    hideEmptyState,
    showToast,
    debounce,
    initializeTheme,
    setupThemeToggle
} from './ui.js';

// State
let currentPage = 1;
let totalPages = 1;
let currentSearch = {};
let allJobs = [];

// DOM Elements
const searchForm = document.getElementById('searchForm');
const searchKeyword = document.getElementById('searchKeyword');
const searchLocation = document.getElementById('searchLocation');
const searchSuggestions = document.getElementById('searchSuggestions');
const jobsResults = document.getElementById('jobsResults');
const resultsCount = document.getElementById('resultsCount');
const emptyState = document.getElementById('emptyState');
const loadMoreContainer = document.getElementById('loadMoreContainer');
const loadMoreBtn = document.getElementById('loadMore');
const pagination = document.getElementById('pagination');
const prevPageBtn = document.getElementById('prevPage');
const nextPageBtn = document.getElementById('nextPage');
const currentPageSpan = document.getElementById('currentPage');
const totalPagesSpan = document.getElementById('totalPages');
const sortSelect = document.getElementById('sortSelect');
const clearFiltersBtn = document.getElementById('clearFilters');
const resetSearchBtn = document.getElementById('resetSearch');
const filterCheckboxes = document.querySelectorAll('input[type="checkbox"]');

/**
 * Initialize search page
 */
function initializeSearchPage() {
    initializeTheme();
    setupThemeToggle(document.getElementById('themeToggle'));
    setupSearchForm();
    setupFilters();
    setupSearchSuggestions();
    setupPagination();
    setupSort();
    
    // Load initial jobs
    loadJobs();
    
    // Load saved filters
    loadSavedFilters();
}

/**
 * Setup theme toggle for search page
 */
function setupThemeToggle(button) {
    if (!button) return;
    
    button.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        const { applyTheme } = require('./ui.js');
        applyTheme(newTheme);
        localStorage.setItem('careerconnect_theme', newTheme);
        showToast(`${newTheme.charAt(0).toUpperCase() + newTheme.slice(1)} mode enabled`, 'info');
    });
}

/**
 * Setup search form
 */
function setupSearchForm() {
    searchForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const keyword = searchKeyword.value.trim();
        const location = searchLocation.value.trim();
        
        currentSearch = { keyword, location };
        currentPage = 1;
        
        // Save to search history
        if (keyword || location) {
            addSearchHistory({ keyword, location });
        }
        
        await loadJobs();
    });
    
    // Load recent searches on focus
    searchKeyword.addEventListener('focus', () => {
        showRecentSearches();
    });
}

/**
 * Setup filters
 */
function setupFilters() {
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', debounce(async () => {
            currentPage = 1;
            await loadJobs();
            saveCurrentFilters();
        }, 300));
    });
    
    clearFiltersBtn.addEventListener('click', () => {
        filterCheckboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
        currentSearch = {};
        currentPage = 1;
        loadJobs();
        clearStoredFilters();
        showToast('Filters cleared', 'info');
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
        
        const suggestions = await getSearchSuggestions(query);
        displaySuggestions(suggestions);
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
 * Setup pagination
 */
function setupPagination() {
    prevPageBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            loadJobs();
        }
    });
    
    nextPageBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            loadJobs();
        }
    });
    
    loadMoreBtn.addEventListener('click', () => {
        currentPage++;
        loadJobs(true);
    });
    
    if (resetSearchBtn) {
        resetSearchBtn.addEventListener('click', () => {
            searchKeyword.value = '';
            searchLocation.value = '';
            filterCheckboxes.forEach(checkbox => checkbox.checked = false);
            currentSearch = {};
            currentPage = 1;
            loadJobs();
        });
    }
}

/**
 * Setup sort
 */
function setupSort() {
    sortSelect.addEventListener('change', () => {
        sortJobs(sortSelect.value);
    });
}

/**
 * Load jobs
 * @param {boolean} append - Whether to append to existing results
 */
async function loadJobs(append = false) {
    showLoading();
    
    if (!append) {
        showSkeletonLoading(jobsResults, 6);
    }
    
    try {
        const filters = getActiveFilters();
        const params = {
            ...currentSearch,
            ...filters,
            page: currentPage
        };
        
        const response = await fetchJobs(params);
        
        hideSkeletonLoading(jobsResults);
        
        allJobs = append ? [...allJobs, ...response.jobs] : response.jobs;
        totalPages = response.totalPages;
        
        displayJobs(response.jobs, append);
        updateResultsCount(response.total);
        updatePagination();
        
        // Show/hide empty state
        if (response.total === 0) {
            showEmptyState(
                jobsResults,
                'No jobs found',
                'Try adjusting your search criteria or filters',
                'Reset Search',
                () => {
                    searchKeyword.value = '';
                    searchLocation.value = '';
                    filterCheckboxes.forEach(checkbox => checkbox.checked = false);
                    currentSearch = {};
                    currentPage = 1;
                    loadJobs();
                }
            );
        } else {
            hideEmptyState(jobsResults);
        }
        
    } catch (error) {
        console.error('Error loading jobs:', error);
        hideSkeletonLoading(jobsResults);
        showToast('Error loading jobs. Please try again.', 'error');
    } finally {
        hideLoading();
    }
}

/**
 * Get active filters
 * @returns {Object} Active filter values
 */
function getActiveFilters() {
    const employmentTypes = [];
    const locationTypes = [];
    const experienceLevels = [];
    
    document.querySelectorAll('input[name="employment_type"]:checked').forEach(checkbox => {
        employmentTypes.push(checkbox.value);
    });
    
    document.querySelectorAll('input[name="location_type"]:checked').forEach(checkbox => {
        locationTypes.push(checkbox.value);
    });
    
    document.querySelectorAll('input[name="experience_level"]:checked').forEach(checkbox => {
        experienceLevels.push(checkbox.value);
    });
    
    return {
        employmentType: employmentTypes.join(','),
        locationType: locationTypes.join(','),
        experienceLevel: experienceLevels.join(',')
    };
}

/**
 * Display jobs in the grid
 * @param {Array} jobs - Array of job objects
 * @param {boolean} append - Whether to append to existing results
 */
function displayJobs(jobs, append = false) {
    if (!append) {
        jobsResults.innerHTML = '';
    }
    
    jobs.forEach(job => {
        const jobCard = createJobCard(job);
        jobsResults.appendChild(jobCard);
    });
}

/**
 * Update results count
 * @param {number} total - Total number of jobs
 */
function updateResultsCount(total) {
    resultsCount.textContent = total.toLocaleString();
}

/**
 * Update pagination controls
 */
function updatePagination() {
    currentPageSpan.textContent = currentPage;
    totalPagesSpan.textContent = totalPages;
    
    prevPageBtn.disabled = currentPage === 1;
    nextPageBtn.disabled = currentPage === totalPages;
    
    // Show/hide pagination based on total pages
    if (totalPages > 1) {
        pagination.hidden = false;
        loadMoreContainer.hidden = true;
    } else {
        pagination.hidden = true;
        loadMoreContainer.hidden = true;
    }
}

/**
 * Sort jobs
 * @param {string} sortBy - Sort criteria
 */
function sortJobs(sortBy) {
    let sortedJobs = [...allJobs];
    
    switch (sortBy) {
        case 'date':
            sortedJobs.sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate));
            break;
        case 'salary':
            sortedJobs.sort((a, b) => {
                const salaryA = parseSalary(a.salary);
                const salaryB = parseSalary(b.salary);
                return salaryB - salaryA;
            });
            break;
        case 'relevance':
        default:
            // Keep original order
            break;
    }
    
    jobsResults.innerHTML = '';
    sortedJobs.forEach(job => {
        const jobCard = createJobCard(job);
        jobsResults.appendChild(jobCard);
    });
}

/**
 * Parse salary string to number
 * @param {string} salary - Salary string
 * @returns {number} Parsed salary value
 */
function parseSalary(salary) {
    if (!salary || salary === 'Not specified') return 0;
    
    // Extract numbers from salary string
    const numbers = salary.match(/\d+/g);
    if (!numbers) return 0;
    
    // Use the highest number (max salary)
    return Math.max(...numbers.map(Number));
}

/**
 * Save current filters
 */
function saveCurrentFilters() {
    const filters = getActiveFilters();
    saveFilters(filters);
}

/**
 * Load saved filters
 */
function loadSavedFilters() {
    const savedFilters = getFilters();
    
    if (savedFilters.employmentType) {
        const types = savedFilters.employmentType.split(',');
        types.forEach(type => {
            const checkbox = document.querySelector(`input[name="employment_type"][value="${type}"]`);
            if (checkbox) checkbox.checked = true;
        });
    }
    
    if (savedFilters.locationType) {
        const types = savedFilters.locationType.split(',');
        types.forEach(type => {
            const checkbox = document.querySelector(`input[name="location_type"][value="${type}"]`);
            if (checkbox) checkbox.checked = true;
        });
    }
    
    if (savedFilters.experienceLevel) {
        const levels = savedFilters.experienceLevel.split(',');
        levels.forEach(level => {
            const checkbox = document.querySelector(`input[name="experience_level"][value="${level}"]`);
            if (checkbox) checkbox.checked = true;
        });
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
    document.addEventListener('DOMContentLoaded', initializeSearchPage);
} else {
    initializeSearchPage();
}
