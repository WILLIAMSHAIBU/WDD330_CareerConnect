/**
 * UI Module - UI Components and Utilities
 * 
 * This module provides reusable UI components and utility functions
 * for displaying job cards, toasts, loading states, and more.
 */

import { isFavorite, addFavorite, removeFavorite } from './storage.js';

// ==================== Toast Notifications ====================

/**
 * Show a toast notification
 * @param {string} message - Toast message
 * @param {string} type - Toast type ('success', 'error', 'info')
 * @param {number} duration - Duration in milliseconds
 */
export function showToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.setAttribute('role', 'alert');
    
    const icon = getToastIcon(type);
    
    toast.innerHTML = `
        <div class="toast-icon">
            ${icon}
        </div>
        <div class="toast-message">${message}</div>
        <button class="toast-close" aria-label="Close notification">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
        </button>
    `;
    
    container.appendChild(toast);
    
    // Auto remove after duration
    const timeout = setTimeout(() => {
        removeToast(toast);
    }, duration);
    
    // Close button handler
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
        clearTimeout(timeout);
        removeToast(toast);
    });
}

/**
 * Get toast icon SVG based on type
 * @param {string} type - Toast type
 * @returns {string} SVG icon
 */
function getToastIcon(type) {
    const icons = {
        success: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM8 15L3 10L4.41 8.59L8 12.17L15.59 4.58L17 6L8 15Z" fill="currentColor"/>
        </svg>`,
        error: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM11 15H9V13H11V15ZM11 11H9V5H11V11Z" fill="currentColor"/>
        </svg>`,
        info: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM11 15H9V9H11V15ZM11 7H9V5H11V7Z" fill="currentColor"/>
        </svg>`
    };
    
    return icons[type] || icons.info;
}

/**
 * Remove toast with animation
 * @param {HTMLElement} toast - Toast element to remove
 */
function removeToast(toast) {
    toast.style.animation = 'toast-out 0.3s ease forwards';
    setTimeout(() => {
        toast.remove();
    }, 300);
}

// ==================== Loading States ====================

/**
 * Show loading spinner
 */
export function showLoading() {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        spinner.classList.add('active');
        spinner.setAttribute('aria-hidden', 'false');
    }
}

/**
 * Hide loading spinner
 */
export function hideLoading() {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        spinner.classList.remove('active');
        spinner.setAttribute('aria-hidden', 'true');
    }
}

/**
 * Set loading state on a container
 * @param {HTMLElement} container - Container element
 * @param {boolean} loading - Loading state
 */
export function setLoading(container, loading) {
    if (loading) {
        container.classList.add('loading');
    } else {
        container.classList.remove('loading');
    }
}

// ==================== Job Card Component ====================

/**
 * Create a job card element
 * @param {Object} job - Job object
 * @param {boolean} showBookmark - Whether to show bookmark button
 * @returns {HTMLElement} Job card element
 */
export function createJobCard(job, showBookmark = true) {
    const card = document.createElement('div');
    card.className = 'job-card fade-in';
    card.setAttribute('role', 'article');
    card.setAttribute('tabindex', '0');
    
    const isFav = isFavorite(job.id);
    const logoUrl = job.logo || getDefaultLogo(job.company);
    const postedDate = formatDate(job.postedDate);
    
    card.innerHTML = `
        <div class="job-card-header">
            <img 
                src="${logoUrl}" 
                alt="${job.company} logo" 
                class="job-card-logo"
                onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2248%22 height=%2248%22 viewBox=%220 0 48 48%22%3E%3Crect width=%2248%22 height=%2248%22 fill=%22%23E5F0FF%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22Arial%22 font-size=%2220%22 fill=%22%230F62FE%22%3E${job.company.charAt(0).toUpperCase()}%3C/text%3E%3C/svg%3E'"
            >
            <div>
                <h3 class="job-card-title">${escapeHtml(job.title)}</h3>
                <p class="job-card-company">${escapeHtml(job.company)}</p>
            </div>
        </div>
        <div class="job-card-body">
            <p class="job-card-description">${escapeHtml(truncateText(job.description, 120))}</p>
            <div class="job-card-tags">
                <span class="job-card-tag">${escapeHtml(job.employmentType)}</span>
                ${job.remote ? '<span class="job-card-tag">Remote</span>' : ''}
            </div>
        </div>
        <div class="job-card-footer">
            <span class="job-card-salary">${escapeHtml(job.salary)}</span>
            <span class="job-card-posted">${postedDate}</span>
            ${showBookmark ? `
                <button class="bookmark-button ${isFav ? 'bookmarked' : ''}" 
                        data-job-id="${job.id}" 
                        aria-label="${isFav ? 'Remove from favorites' : 'Add to favorites'}"
                        aria-pressed="${isFav}">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 5C5 3.34315 6.34315 2 8 2H12C13.6569 2 15 3.34315 15 5V18L10 15L5 18V5Z" 
                              stroke="currentColor" 
                              stroke-width="2" 
                              stroke-linecap="round" 
                              stroke-linejoin="round"
                              fill="${isFav ? 'currentColor' : 'none'}"/>
                    </svg>
                </button>
            ` : ''}
        </div>
    `;
    
    // Add click handler for card navigation
    card.addEventListener('click', (e) => {
        if (!e.target.closest('.bookmark-button')) {
            navigateToJob(job);
        }
    });
    
    // Add keyboard navigation
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.target.closest('.bookmark-button')) {
            navigateToJob(job);
        }
    });
    
    // Add bookmark handler
    if (showBookmark) {
        const bookmarkBtn = card.querySelector('.bookmark-button');
        bookmarkBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleBookmark(job.id, bookmarkBtn);
        });
    }
    
    return card;
}

/**
 * Get default logo for company
 * @param {string} companyName - Company name
 * @returns {string} Default logo URL
 */
function getDefaultLogo(companyName) {
    const firstLetter = companyName.charAt(0).toUpperCase();
    return `data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"%3E%3Crect width="48" height="48" fill="%23E5F0FF"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="20" fill="%230F62FE"%3E${firstLetter}%3C/text%3E%3C/svg%3E`;
}

/**
 * Toggle bookmark status
 * @param {string} jobId - Job ID
 * @param {HTMLElement} button - Bookmark button element
 */
async function toggleBookmark(jobId, button) {
    try {
        const { fetchJobById } = await import('./api.js');
        const job = await fetchJobById(jobId);
        
        if (!job) {
            showToast('Job not found', 'error');
            return;
        }
        
        if (isFavorite(jobId)) {
            removeFavorite(jobId);
            button.classList.remove('bookmarked');
            button.setAttribute('aria-pressed', 'false');
            button.setAttribute('aria-label', 'Add to favorites');
            button.querySelector('svg').setAttribute('fill', 'none');
            showToast('Removed from favorites', 'info');
        } else {
            addFavorite(job);
            button.classList.add('bookmarked');
            button.setAttribute('aria-pressed', 'true');
            button.setAttribute('aria-label', 'Remove from favorites');
            button.querySelector('svg').setAttribute('fill', 'currentColor');
            showToast('Added to favorites', 'success');
        }
    } catch (error) {
        console.error('Error toggling bookmark:', error);
        showToast('Error updating favorites', 'error');
    }
}

/**
 * Navigate to job details
 * @param {Object} job - Job object
 */
function navigateToJob(job) {
    // Store job data for details page
    sessionStorage.setItem('currentJob', JSON.stringify(job));
    
    // Show job details modal
    showJobModal(job);
}

/**
 * Show job details modal
 * @param {Object} job - Job object
 */
function showJobModal(job) {
    const modal = document.getElementById('jobModal');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalBody) return;
    
    const logoUrl = job.logo || getDefaultLogo(job.company);
    const postedDate = formatDate(job.postedDate);
    
    modalBody.innerHTML = `
        <div class="job-detail-header">
            <img 
                src="${logoUrl}" 
                alt="${job.company} logo" 
                class="job-detail-logo"
                onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22 viewBox=%220 0 80 80%22%3E%3Crect width=%2280%22 height=%2280%22 fill=%22%23E5F0FF%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22Arial%22 font-size=%2236%22 fill=%22%230F62FE%22%3E${job.company.charAt(0).toUpperCase()}%3C/text%3E%3C/svg%3E'"
            >
            <div class="job-detail-title-section">
                <h2 class="job-detail-title">${escapeHtml(job.title)}</h2>
                <p class="job-detail-company">${escapeHtml(job.company)}</p>
                <div class="job-detail-meta">
                    <div class="job-detail-meta-item">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1Z" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M8 5V8L10 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>${postedDate}</span>
                    </div>
                    <div class="job-detail-meta-item">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 1L3 5V11C3 11.5304 3.21071 12.0391 3.58579 12.4142C3.96086 12.7893 4.46957 13 5 13H11C11.5304 13 12.0391 12.7893 12.4142 12.4142C12.7893 12.0391 13 11.5304 13 11V5L8 1Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>${escapeHtml(job.location)}</span>
                    </div>
                    <div class="job-detail-meta-item">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 13C10.7614 13 13 10.7614 13 8C13 5.23858 10.7614 3 8 3C5.23858 3 3 5.23858 3 8C3 10.7614 5.23858 13 8 13Z" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M8 5V8L10 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>${escapeHtml(job.employmentType)}</span>
                    </div>
                    <div class="job-detail-meta-item">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1Z" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M8 4V8L11 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>${escapeHtml(job.salary)}</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="job-detail-section">
            <h3 class="job-detail-section-title">Description</h3>
            <div class="job-detail-description">
                ${escapeHtml(job.description)}
            </div>
        </div>
        
        ${job.tags && job.tags.length > 0 ? `
        <div class="job-detail-section">
            <h3 class="job-detail-section-title">Tags</h3>
            <div class="job-detail-tags">
                ${job.tags.map(tag => `<span class="job-detail-tag">${escapeHtml(tag)}</span>`).join('')}
            </div>
        </div>
        ` : ''}
        
        <div class="job-detail-section">
            <h3 class="job-detail-section-title">Apply for this position</h3>
            <form class="application-form" id="applicationForm">
                <div class="form-row">
                    <div class="form-group">
                        <label for="firstName">First Name *</label>
                        <input type="text" id="firstName" name="firstName" required>
                    </div>
                    <div class="form-group">
                        <label for="lastName">Last Name *</label>
                        <input type="text" id="lastName" name="lastName" required>
                    </div>
                </div>
                
                <div class="form-group">
                    <label for="email">Email *</label>
                    <input type="email" id="email" name="email" required>
                </div>
                
                <div class="form-group">
                    <label for="country">Country *</label>
                    <input type="text" id="country" name="country" required>
                </div>
                
                <div class="form-group">
                    <label for="coverLetter">Cover Letter</label>
                    <textarea id="coverLetter" name="coverLetter" rows="5" placeholder="Tell us why you're interested in this position..."></textarea>
                </div>
                
                <div class="form-group">
                    <label for="cv">CV/Resume *</label>
                    <input type="file" id="cv" name="cv" accept=".pdf,.doc,.docx" required>
                    <small class="form-hint">Accepted formats: PDF, DOC, DOCX</small>
                </div>
                
                <div class="job-detail-actions">
                    <button type="submit" class="job-detail-button primary">
                        Submit Application
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                    <button type="button" class="job-detail-button secondary" id="modalBookmarkButton" data-job-id="${job.id}">
                        ${isFavorite(job.id) ? 'Remove from Favorites' : 'Add to Favorites'}
                    </button>
                </div>
            </form>
        </div>
    `;
    
    // Add bookmark button handler
    const bookmarkBtn = modalBody.querySelector('#modalBookmarkButton');
    if (bookmarkBtn) {
        bookmarkBtn.addEventListener('click', async () => {
            try {
                const { fetchJobById } = await import('./api.js');
                const jobData = await fetchJobById(job.id);
                
                if (!jobData) {
                    showToast('Job not found', 'error');
                    return;
                }
                
                if (isFavorite(job.id)) {
                    removeFavorite(job.id);
                    bookmarkBtn.textContent = 'Add to Favorites';
                    showToast('Removed from favorites', 'info');
                } else {
                    addFavorite(jobData);
                    bookmarkBtn.textContent = 'Remove from Favorites';
                    showToast('Added to favorites', 'success');
                }
            } catch (error) {
                console.error('Error toggling bookmark:', error);
                showToast('Error updating favorites', 'error');
            }
        });
    }
    
    // Add form submission handler
    const applicationForm = modalBody.querySelector('#applicationForm');
    if (applicationForm) {
        applicationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleApplicationSubmit(job, applicationForm);
        });
    }
    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Trap focus in modal
    const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    firstElement.focus();
    
    modal.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                }
            } else {
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        }
        
        if (e.key === 'Escape') {
            hideJobModal();
        }
    });
}

/**
 * Hide job details modal
 */
function hideJobModal() {
    const modal = document.getElementById('jobModal');
    if (!modal) return;
    
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

/**
 * Handle application form submission
 * @param {Object} job - Job object
 * @param {HTMLFormElement} form - Form element
 */
function handleApplicationSubmit(job, form) {
    const formData = new FormData(form);
    const cvFile = formData.get('cv');
    
    // Validate required fields
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');
    const email = formData.get('email');
    const country = formData.get('country');
    
    if (!firstName || !lastName || !email || !country || !cvFile.name) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    // Create application data object
    const applicationData = {
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        firstName: firstName,
        lastName: lastName,
        email: email,
        country: country,
        coverLetter: formData.get('coverLetter') || '',
        cvFileName: cvFile.name,
        cvFileSize: cvFile.size,
        cvFileType: cvFile.type,
        submittedAt: new Date().toISOString()
    };
    
    // Store application in localStorage
    try {
        const applications = JSON.parse(localStorage.getItem('careerconnect_applications') || '[]');
        applications.push(applicationData);
        localStorage.setItem('careerconnect_applications', JSON.stringify(applications));
        
        // Show success message
        showToast('Application submitted successfully!', 'success');
        
        // Reset form and close modal
        form.reset();
        setTimeout(() => {
            hideJobModal();
        }, 1500);
    } catch (error) {
        console.error('Error saving application:', error);
        showToast('Error submitting application', 'error');
    }
}

/**
 * Setup modal event listeners
 */
export function setupModalListeners() {
    const modal = document.getElementById('jobModal');
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = document.getElementById('modalOverlay');
    
    if (!modal) return;
    
    // Close button
    if (modalClose) {
        modalClose.addEventListener('click', hideJobModal);
    }
    
    // Overlay click
    if (modalOverlay) {
        modalOverlay.addEventListener('click', hideJobModal);
    }
}

// ==================== Empty States ====================

/**
 * Show empty state
 * @param {HTMLElement} container - Container element
 * @param {string} title - Empty state title
 * @param {string} message - Empty state message
 * @param {string} actionText - Action button text
 * @param {Function} actionHandler - Action button handler
 */
export function showEmptyState(container, title, message, actionText = null, actionHandler = null) {
    container.innerHTML = `
        <div class="empty-state">
            <svg class="empty-icon" width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="28" stroke="#E0E0E0" stroke-width="4"/>
                <path d="M32 20V32M32 44V44.01" stroke="#E0E0E0" stroke-width="4" stroke-linecap="round"/>
            </svg>
            <h3 class="empty-title">${escapeHtml(title)}</h3>
            <p class="empty-text">${escapeHtml(message)}</p>
            ${actionText ? `<button class="btn btn-primary" id="emptyAction">${escapeHtml(actionText)}</button>` : ''}
        </div>
    `;
    
    if (actionText && actionHandler) {
        const actionBtn = container.querySelector('#emptyAction');
        actionBtn.addEventListener('click', actionHandler);
    }
}

/**
 * Hide empty state
 * @param {HTMLElement} container - Container element
 */
export function hideEmptyState(container) {
    const emptyState = container.querySelector('.empty-state');
    if (emptyState) {
        emptyState.remove();
    }
}

// ==================== Skeleton Loading ====================

/**
 * Show skeleton loading state
 * @param {HTMLElement} container - Container element
 * @param {number} count - Number of skeleton items
 */
export function showSkeletonLoading(container, count = 3) {
    const skeletons = Array(count).fill(0).map(() => `
        <div class="job-card skeleton" aria-hidden="true">
            <div class="job-card-header">
                <div class="skeleton-logo"></div>
                <div class="skeleton-text skeleton-title"></div>
            </div>
            <div class="job-card-body">
                <div class="skeleton-text skeleton-line"></div>
                <div class="skeleton-text skeleton-line"></div>
                <div class="skeleton-text skeleton-short"></div>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = skeletons;
}

/**
 * Hide skeleton loading
 * @param {HTMLElement} container - Container element
 */
export function hideSkeletonLoading(container) {
    const skeletons = container.querySelectorAll('.skeleton');
    skeletons.forEach(skeleton => skeleton.remove());
}

// ==================== Theme Management ====================

/**
 * Apply theme to document
 * @param {string} theme - Theme name ('light' or 'dark')
 */
export function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.body.classList.remove('light-theme', 'dark-theme');
    document.body.classList.add(`${theme}-theme`);
}

export { hideJobModal };

/**
 * Initialize theme from storage or system preference
 */
export function initializeTheme() {
    const savedTheme = localStorage.getItem('careerconnect_theme');
    
    // Check system preference if no saved theme
    if (!savedTheme) {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        applyTheme(prefersDark ? 'dark' : 'light');
    } else {
        applyTheme(savedTheme);
    }
}

/**
 * Setup theme toggle button
 * @param {HTMLElement} button - Theme toggle button
 */
export function setupThemeToggle(button) {
    if (!button) return;
    
    button.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        applyTheme(newTheme);
        localStorage.setItem('careerconnect_theme', newTheme);
        showToast(`${newTheme.charAt(0).toUpperCase() + newTheme.slice(1)} mode enabled`, 'info');
    });
}

// ==================== Utility Functions ====================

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

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength).trim() + '...';
}

/**
 * Format date to relative time
 * @param {string} dateString - ISO date string
 * @returns {string} Formatted date
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (days > 30) {
        return date.toLocaleDateString();
    } else if (days > 0) {
        return `${days} day${days > 1 ? 's' : ''} ago`;
    } else if (hours > 0) {
        return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else if (minutes > 0) {
        return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    } else {
        return 'Just now';
    }
}

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
export function throttle(func, limit = 300) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Animate element
 * @param {HTMLElement} element - Element to animate
 * @param {string} animation - Animation name
 * @param {number} duration - Animation duration
 */
export function animateElement(element, animation, duration = 300) {
    element.style.animation = `${animation} ${duration}ms ease forwards`;
}

/**
 * Smooth scroll to element
 * @param {HTMLElement} element - Element to scroll to
 * @param {number} offset - Offset from top
 */
export function scrollToElement(element, offset = 0) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    
    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
}

/**
 * Copy text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} Success status
 */
export async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        showToast('Copied to clipboard', 'success');
        return true;
    } catch (error) {
        console.error('Error copying to clipboard:', error);
        showToast('Failed to copy', 'error');
        return false;
    }
}

/**
 * Share content
 * @param {Object} data - Share data
 * @returns {Promise<boolean>} Success status
 */
export async function shareContent(data) {
    if (navigator.share) {
        try {
            await navigator.share(data);
            return true;
        } catch (error) {
            if (error.name !== 'AbortError') {
                console.error('Error sharing:', error);
            }
            return false;
        }
    } else {
        // Fallback: copy to clipboard
        return await copyToClipboard(data.url || data.title);
    }
}
