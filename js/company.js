/**
 * Company Module - Company Page Functionality
 * 
 * This module handles the company page including displaying company
 * information, open positions, and similar companies.
 */

import { fetchCompanyInfo, fetchJobs } from './api.js';
import { addRecentlyViewed } from './storage.js';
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
    shareContent
} from './ui.js';

// DOM Elements
const companyLogoContainer = document.getElementById('companyLogoContainer');
const companyName = document.getElementById('company-name');
const companyIndustry = document.getElementById('companyIndustry');
const companyLocationText = document.getElementById('companyLocationText');
const companyWebsite = document.getElementById('companyWebsite');
const companyDescription = document.getElementById('companyDescription');
const companyJobs = document.getElementById('companyJobs');
const jobsEmptyState = document.getElementById('jobsEmptyState');
const statIndustry = document.getElementById('statIndustry');
const statSize = document.getElementById('statSize');
const statFounded = document.getElementById('statFounded');
const statPositions = document.getElementById('statPositions');
const followCompanyBtn = document.getElementById('followCompany');
const shareCompanyBtn = document.getElementById('shareCompany');
const similarCompanies = document.getElementById('similarCompanies');

// State
let currentCompany = null;

/**
 * Initialize company page
 */
function initializeCompanyPage() {
    initializeTheme();
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        setupThemeToggle(themeToggle);
    }
    setupEventListeners();
    loadCompanyData();
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    followCompanyBtn?.addEventListener('click', () => {
        // Toggle follow state (would be implemented with storage)
        const isFollowing = followCompanyBtn.classList.contains('following');
        
        if (isFollowing) {
            followCompanyBtn.classList.remove('following');
            followCompanyBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 1L10 5H14L11 8L12 12L8 10L4 12L5 8L2 5H6L8 1Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Follow Company
            `;
            showToast('Unfollowed company', 'info');
        } else {
            followCompanyBtn.classList.add('following');
            followCompanyBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 1L10 5H14L11 8L12 12L8 10L4 12L5 8L2 5H6L8 1Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Following
            `;
            showToast('Now following company', 'success');
        }
    });
    
    shareCompanyBtn?.addEventListener('click', async () => {
        if (currentCompany) {
            await shareContent({
                title: currentCompany.name,
                text: `Check out ${currentCompany.name} on CareerConnect`,
                url: window.location.href
            });
        }
    });
}

/**
 * Load company data
 */
async function loadCompanyData() {
    showLoading();
    
    // Get company name from URL parameter or session storage
    const urlParams = new URLSearchParams(window.location.search);
    const companyNameParam = urlParams.get('company');
    
    // Fallback to session storage
    const storedJob = sessionStorage.getItem('currentJob');
    const jobData = storedJob ? JSON.parse(storedJob) : null;
    const companyNameToLoad = companyNameParam || (jobData ? jobData.company : null);
    
    if (!companyNameToLoad) {
        hideLoading();
        showEmptyState(
            document.querySelector('.company-main'),
            'Company not found',
            'Please search for a company or navigate from a job listing',
            'Browse Jobs',
            () => {
                window.location.href = 'jobs.html';
            }
        );
        return;
    }
    
    showSkeletonLoading(companyJobs, 3);
    
    try {
        const companyInfo = await fetchCompanyInfo(companyNameToLoad);
        
        hideSkeletonLoading(companyJobs);
        
        if (!companyInfo) {
            hideLoading();
            showEmptyState(
                document.querySelector('.company-main'),
                'Company not found',
                'Could not find information for this company',
                'Browse Jobs',
                () => {
                    window.location.href = 'jobs.html';
                }
            );
            return;
        }
        
        currentCompany = companyInfo;
        displayCompanyInfo(companyInfo);
        displayCompanyJobs(companyInfo.jobs);
        displaySimilarCompanies(companyInfo.jobs);
        
        // Add to recently viewed
        if (jobData) {
            addRecentlyViewed(jobData);
        }
        
    } catch (error) {
        console.error('Error loading company data:', error);
        hideSkeletonLoading(companyJobs);
        hideLoading();
        showToast('Error loading company information', 'error');
    }
}

/**
 * Display company information
 * @param {Object} company - Company object
 */
function displayCompanyInfo(company) {
    // Update company name
    companyName.textContent = company.name;
    document.title = `${company.name} - CareerConnect`;
    
    // Update industry
    companyIndustry.textContent = company.industry || 'Technology';
    
    // Update location
    companyLocationText.textContent = company.location || 'Multiple locations';
    
    // Update website
    if (company.website) {
        companyWebsite.href = company.website;
        companyWebsite.hidden = false;
    } else {
        companyWebsite.hidden = true;
    }
    
    // Update description
    companyDescription.textContent = company.description || 'No description available.';
    
    // Update logo
    if (company.logo) {
        companyLogoContainer.innerHTML = `
            <img src="${company.logo}" alt="${company.name} logo" class="company-logo">
        `;
    } else {
        companyLogoContainer.innerHTML = `
            <div class="company-logo" style="display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%); color: white; font-size: 2rem; font-weight: bold;">
                ${company.name.charAt(0).toUpperCase()}
            </div>
        `;
    }
    
    // Update stats
    statIndustry.textContent = company.stats?.industry || company.industry || 'Technology';
    statSize.textContent = company.stats?.size || '100-500 employees';
    statFounded.textContent = company.stats?.founded || '2010';
    statPositions.textContent = company.jobs?.length || company.stats?.openPositions || '0';
}

/**
 * Display company jobs
 * @param {Array} jobs - Array of job objects
 */
function displayCompanyJobs(jobs) {
    companyJobs.innerHTML = '';
    
    if (!jobs || jobs.length === 0) {
        jobsEmptyState.hidden = false;
        return;
    }
    
    jobsEmptyState.hidden = true;
    
    jobs.forEach(job => {
        const jobCard = createJobCard(job, true);
        companyJobs.appendChild(jobCard);
    });
}

/**
 * Display similar companies
 * @param {Array} jobs - Array of job objects to extract companies from
 */
function displaySimilarCompanies(jobs) {
    if (!jobs || jobs.length === 0) {
        similarCompanies.innerHTML = '<p style="color: var(--text-tertiary); font-size: 0.875rem;">No similar companies found</p>';
        return;
    }
    
    // Extract unique companies
    const uniqueCompanies = new Map();
    jobs.forEach(job => {
        if (!uniqueCompanies.has(job.company)) {
            uniqueCompanies.set(job.company, {
                name: job.company,
                logo: job.logo,
                location: job.location
            });
        }
    });
    
    // Convert to array and take first 5
    const companies = Array.from(uniqueCompanies.values()).slice(0, 5);
    
    similarCompanies.innerHTML = companies.map(company => `
        <a href="company.html?company=${encodeURIComponent(company.name)}" class="similar-company">
            <img src="${company.logo || getDefaultLogo(company.name)}" alt="${company.name}" class="similar-company-logo">
            <span class="similar-company-name">${escapeHtml(company.name)}</span>
        </a>
    `).join('');
}

/**
 * Get default company logo
 * @param {string} companyName - Company name
 * @returns {string} Default logo URL
 */
function getDefaultLogo(companyName) {
    const firstLetter = companyName.charAt(0).toUpperCase();
    return `data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"%3E%3Crect width="32" height="32" fill="%23E5F0FF"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="14" fill="%230F62FE"%3E${firstLetter}%3C/text%3E%3C/svg%3E`;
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
    document.addEventListener('DOMContentLoaded', initializeCompanyPage);
} else {
    initializeCompanyPage();
}
