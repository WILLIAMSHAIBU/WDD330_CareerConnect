/**
 * Storage Module - Local Storage Management
 * 
 * This module handles all Local Storage operations for the application,
 * including favorites, search history, theme preferences, and recently viewed jobs.
 */

// Storage Keys
const STORAGE_KEYS = {
    FAVORITES: 'careerconnect_favorites',
    SEARCH_HISTORY: 'careerconnect_search_history',
    THEME: 'careerconnect_theme',
    RECENTLY_VIEWED: 'careerconnect_recently_viewed',
    FILTERS: 'careerconnect_filters'
};

/**
 * Default values for storage items
 */
const DEFAULTS = {
    favorites: [],
    searchHistory: [],
    theme: 'light',
    recentlyViewed: [],
    filters: {}
};

/**
 * Safely get item from Local Storage
 * @param {string} key - Storage key
 * @param {*} defaultValue - Default value if key doesn't exist
 * @returns {*} Stored value or default
 */
function getItem(key, defaultValue = null) {
    try {
        const item = localStorage.getItem(key);
        if (item === null) {
            return defaultValue;
        }
        return JSON.parse(item);
    } catch (error) {
        console.error(`Error reading from Local Storage (${key}):`, error);
        return defaultValue;
    }
}

/**
 * Safely set item in Local Storage
 * @param {string} key - Storage key
 * @param {*} value - Value to store
 * @returns {boolean} Success status
 */
function setItem(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error(`Error writing to Local Storage (${key}):`, error);
        return false;
    }
}

/**
 * Safely remove item from Local Storage
 * @param {string} key - Storage key
 * @returns {boolean} Success status
 */
function removeItem(key) {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error(`Error removing from Local Storage (${key}):`, error);
        return false;
    }
}

/**
 * Clear all application data from Local Storage
 * @returns {boolean} Success status
 */
function clearAll() {
    try {
        Object.values(STORAGE_KEYS).forEach(key => {
            localStorage.removeItem(key);
        });
        return true;
    } catch (error) {
        console.error('Error clearing Local Storage:', error);
        return false;
    }
}

// ==================== Favorites Management ====================

/**
 * Get all favorite jobs
 * @returns {Array} Array of favorite job objects
 */
export function getFavorites() {
    return getItem(STORAGE_KEYS.FAVORITES, DEFAULTS.favorites);
}

/**
 * Add a job to favorites
 * @param {Object} job - Job object to add
 * @returns {boolean} Success status
 */
export function addFavorite(job) {
    try {
        const favorites = getFavorites();
        
        // Check if job already exists
        const exists = favorites.some(fav => fav.id === job.id);
        if (exists) {
            return false;
        }
        
        // Add timestamp
        job.addedAt = new Date().toISOString();
        
        favorites.unshift(job);
        
        // Limit to 50 favorites
        if (favorites.length > 50) {
            favorites.pop();
        }
        
        return setItem(STORAGE_KEYS.FAVORITES, favorites);
    } catch (error) {
        console.error('Error adding favorite:', error);
        return false;
    }
}

/**
 * Remove a job from favorites
 * @param {string} jobId - ID of job to remove
 * @returns {boolean} Success status
 */
export function removeFavorite(jobId) {
    try {
        const favorites = getFavorites();
        const filtered = favorites.filter(fav => fav.id !== jobId);
        return setItem(STORAGE_KEYS.FAVORITES, filtered);
    } catch (error) {
        console.error('Error removing favorite:', error);
        return false;
    }
}

/**
 * Check if a job is in favorites
 * @param {string} jobId - Job ID to check
 * @returns {boolean} True if job is favorited
 */
export function isFavorite(jobId) {
    const favorites = getFavorites();
    return favorites.some(fav => fav.id === jobId);
}

/**
 * Clear all favorites
 * @returns {boolean} Success status
 */
export function clearFavorites() {
    return setItem(STORAGE_KEYS.FAVORITES, DEFAULTS.favorites);
}

/**
 * Get favorites count
 * @returns {number} Number of favorite jobs
 */
export function getFavoritesCount() {
    return getFavorites().length;
}

// ==================== Search History Management ====================

/**
 * Get search history
 * @returns {Array} Array of search history items
 */
export function getSearchHistory() {
    return getItem(STORAGE_KEYS.SEARCH_HISTORY, DEFAULTS.searchHistory);
}

/**
 * Add a search to history
 * @param {Object} search - Search object with keyword and location
 * @returns {boolean} Success status
 */
export function addSearchHistory(search) {
    try {
        const history = getSearchHistory();
        
        // Remove if already exists (to move to top)
        const filtered = history.filter(item => 
            item.keyword !== search.keyword || item.location !== search.location
        );
        
        // Add new search with timestamp
        search.timestamp = new Date().toISOString();
        filtered.unshift(search);
        
        // Limit to 20 items
        if (filtered.length > 20) {
            filtered.pop();
        }
        
        return setItem(STORAGE_KEYS.SEARCH_HISTORY, filtered);
    } catch (error) {
        console.error('Error adding search history:', error);
        return false;
    }
}

/**
 * Clear search history
 * @returns {boolean} Success status
 */
export function clearSearchHistory() {
    return setItem(STORAGE_KEYS.SEARCH_HISTORY, DEFAULTS.searchHistory);
}

/**
 * Get recent search suggestions
 * @param {number} limit - Maximum number of suggestions
 * @returns {Array} Array of recent search terms
 */
export function getRecentSearches(limit = 5) {
    const history = getSearchHistory();
    return history.slice(0, limit).map(item => item.keyword);
}

// ==================== Theme Management ====================

/**
 * Get current theme preference
 * @returns {string} Theme name ('light' or 'dark')
 */
export function getTheme() {
    return getItem(STORAGE_KEYS.THEME, DEFAULTS.theme);
}

/**
 * Set theme preference
 * @param {string} theme - Theme name ('light' or 'dark')
 * @returns {boolean} Success status
 */
export function setTheme(theme) {
    return setItem(STORAGE_KEYS.THEME, theme);
}

/**
 * Toggle theme
 * @returns {string} New theme name
 */
export function toggleTheme() {
    const currentTheme = getTheme();
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    return newTheme;
}

// ==================== Recently Viewed Management ====================

/**
 * Get recently viewed jobs
 * @returns {Array} Array of recently viewed job objects
 */
export function getRecentlyViewed() {
    return getItem(STORAGE_KEYS.RECENTLY_VIEWED, DEFAULTS.recentlyViewed);
}

/**
 * Add a job to recently viewed
 * @param {Object} job - Job object to add
 * @returns {boolean} Success status
 */
export function addRecentlyViewed(job) {
    try {
        const recentlyViewed = getRecentlyViewed();
        
        // Remove if already exists (to move to top)
        const filtered = recentlyViewed.filter(item => item.id !== job.id);
        
        // Add with timestamp
        job.viewedAt = new Date().toISOString();
        filtered.unshift(job);
        
        // Limit to 10 items
        if (filtered.length > 10) {
            filtered.pop();
        }
        
        return setItem(STORAGE_KEYS.RECENTLY_VIEWED, filtered);
    } catch (error) {
        console.error('Error adding recently viewed:', error);
        return false;
    }
}

/**
 * Clear recently viewed
 * @returns {boolean} Success status
 */
export function clearRecentlyViewed() {
    return setItem(STORAGE_KEYS.RECENTLY_VIEWED, DEFAULTS.recentlyViewed);
}

/**
 * Remove a job from recently viewed
 * @param {string} jobId - Job ID to remove
 * @returns {boolean} Success status
 */
export function removeRecentlyViewed(jobId) {
    try {
        const recentlyViewed = getRecentlyViewed();
        const filtered = recentlyViewed.filter(item => item.id !== jobId);
        return setItem(STORAGE_KEYS.RECENTLY_VIEWED, filtered);
    } catch (error) {
        console.error('Error removing recently viewed:', error);
        return false;
    }
}

// ==================== Filter Management ====================

/**
 * Get saved filters
 * @returns {Object} Saved filter preferences
 */
export function getFilters() {
    return getItem(STORAGE_KEYS.FILTERS, DEFAULTS.filters);
}

/**
 * Save filters
 * @param {Object} filters - Filter object to save
 * @returns {boolean} Success status
 */
export function saveFilters(filters) {
    return setItem(STORAGE_KEYS.FILTERS, filters);
}

/**
 * Clear saved filters
 * @returns {boolean} Success status
 */
export function clearFilters() {
    return setItem(STORAGE_KEYS.FILTERS, DEFAULTS.filters);
}

// ==================== Utility Functions ====================

/**
 * Get storage usage information
 * @returns {Object} Storage usage stats
 */
export function getStorageInfo() {
    try {
        let totalSize = 0;
        const items = {};
        
        Object.values(STORAGE_KEYS).forEach(key => {
            const item = localStorage.getItem(key);
            if (item) {
                const size = new Blob([item]).size;
                totalSize += size;
                items[key] = {
                    size: size,
                    sizeFormatted: formatBytes(size)
                };
            }
        });
        
        return {
            totalSize,
            totalSizeFormatted: formatBytes(totalSize),
            items,
            itemCount: Object.keys(items).length
        };
    } catch (error) {
        console.error('Error getting storage info:', error);
        return null;
    }
}

/**
 * Format bytes to human-readable format
 * @param {number} bytes - Size in bytes
 * @returns {string} Formatted size string
 */
function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Export all data for backup
 * @returns {Object} All stored data
 */
export function exportData() {
    return {
        favorites: getFavorites(),
        searchHistory: getSearchHistory(),
        theme: getTheme(),
        recentlyViewed: getRecentlyViewed(),
        filters: getFilters(),
        exportedAt: new Date().toISOString()
    };
}

/**
 * Import data from backup
 * @param {Object} data - Data to import
 * @returns {boolean} Success status
 */
export function importData(data) {
    try {
        if (data.favorites) setItem(STORAGE_KEYS.FAVORITES, data.favorites);
        if (data.searchHistory) setItem(STORAGE_KEYS.SEARCH_HISTORY, data.searchHistory);
        if (data.theme) setItem(STORAGE_KEYS.THEME, data.theme);
        if (data.recentlyViewed) setItem(STORAGE_KEYS.RECENTLY_VIEWED, data.recentlyViewed);
        if (data.filters) setItem(STORAGE_KEYS.FILTERS, data.filters);
        return true;
    } catch (error) {
        console.error('Error importing data:', error);
        return false;
    }
}

/**
 * Check if Local Storage is available
 * @returns {boolean} True if Local Storage is available
 */
export function isStorageAvailable() {
    try {
        const test = '__storage_test__';
        localStorage.setItem(test, test);
        localStorage.removeItem(test);
        return true;
    } catch (error) {
        return false;
    }
}

/**
 * Initialize storage with default values if needed
 */
export function initializeStorage() {
    if (!isStorageAvailable()) {
        console.warn('Local Storage is not available');
        return;
    }
    
    // Initialize with defaults if keys don't exist
    Object.entries(STORAGE_KEYS).forEach(([key, storageKey]) => {
        if (localStorage.getItem(storageKey) === null) {
            const defaultValue = DEFAULTS[key.toLowerCase()] || null;
            if (defaultValue !== null) {
                setItem(storageKey, defaultValue);
            }
        }
    });
}
