/**
 * API Module - Job Data Abstraction Layer
 * 
 * This module provides a unified interface for fetching job data
 * from multiple job APIs with automatic fallback support.
 */

// API Configuration
const API_CONFIG = {
    // Primary API: Arbeitnow (free, no auth required)
    arbeitnow: {
        baseUrl: 'https://www.arbeitnow.com/api/job-board-api',
        endpoints: {
            jobs: '/jobs',
            recent: '/jobs?page=1'
        }
    },
    
    // Fallback API: Remotive (free, no auth required)
    remotive: {
        baseUrl: 'https://remotive.com/api',
        endpoints: {
            jobs: '/remote-jobs',
            search: '/remote-jobs?search='
        }
    },
    
    // Additional fallback options for future implementation
    // remoteok: 'https://remoteok.com/api',
    // adzuna: requires API key
};

// API State
let currentApiProvider = 'arbeitnow';
let requestQueue = [];
let isRateLimited = false;

/**
 * Normalize job data from different API providers to a common format
 * @param {Object} rawJob - Raw job data from API
 * @param {string} provider - API provider name
 * @returns {Object} Normalized job object
 */
function normalizeJobData(rawJob, provider) {
    switch (provider) {
        case 'arbeitnow':
            return {
                id: rawJob.slug || generateJobId(rawJob),
                title: rawJob.title || 'Untitled Position',
                company: rawJob.company_name || 'Unknown Company',
                location: rawJob.location || 'Remote',
                description: rawJob.description || 'No description available',
                salary: rawJob.salary || 'Not specified',
                employmentType: rawJob.job_type || 'Full-time',
                postedDate: rawJob.publication_date || new Date().toISOString(),
                url: rawJob.url || '#',
                logo: rawJob.company_logo || null,
                tags: rawJob.tags || [],
                remote: rawJob.remote || false,
                industry: 'Technology',
                requirements: rawJob.requirements || []
            };
            
        case 'remotive':
            return {
                id: rawJob.id || generateJobId(rawJob),
                title: rawJob.title || 'Untitled Position',
                company: rawJob.company_name || 'Unknown Company',
                location: rawJob.candidate_required_location || 'Remote',
                description: rawJob.description || 'No description available',
                salary: rawJob.salary || 'Not specified',
                employmentType: rawJob.job_type || 'Full-time',
                postedDate: rawJob.publication_date || new Date().toISOString(),
                url: rawJob.url || '#',
                logo: rawJob.company_logo || null,
                tags: rawJob.tags || [],
                remote: true,
                industry: rawJob.category || 'Technology',
                requirements: []
            };
            
        default:
            return {
                id: generateJobId(rawJob),
                title: rawJob.title || 'Untitled Position',
                company: rawJob.company || 'Unknown Company',
                location: rawJob.location || 'Not specified',
                description: rawJob.description || 'No description available',
                salary: rawJob.salary || 'Not specified',
                employmentType: rawJob.type || 'Full-time',
                postedDate: rawJob.date || new Date().toISOString(),
                url: rawJob.url || '#',
                logo: rawJob.logo || null,
                tags: rawJob.tags || [],
                remote: false,
                industry: 'Technology',
                requirements: []
            };
    }
}

/**
 * Generate a unique job ID
 * @param {Object} job - Job object
 * @returns {string} Unique ID
 */
function generateJobId(job) {
    return `${job.company}-${job.title}-${Date.now()}`.replace(/\s+/g, '-').toLowerCase();
}

/**
 * Fetch data from API with error handling and retry logic
 * @param {string} url - API endpoint URL
 * @param {Object} options - Fetch options
 * @returns {Promise<Object>} API response data
 */
async function fetchWithRetry(url, options = {}, retries = 1, timeoutMs = 1500) {
    for (let i = 0; i < retries; i++) {
        try {
            const response = await fetchWithTimeout(url, options, timeoutMs);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            return data;
            
        } catch (error) {
            if (i === retries - 1) {
                throw error;
            }
            
            // Short backoff before retrying once
            await new Promise(resolve => setTimeout(resolve, 500));
        }
    }
}

async function fetchWithTimeout(url, options = {}, timeoutMs) {
    const controller = new AbortController();
    let timeoutId;

    const timeoutPromise = new Promise((_, reject) => {
        timeoutId = setTimeout(() => {
            controller.abort();
            reject(new Error(`Request timed out after ${timeoutMs}ms`));
        }, timeoutMs);
    });

    try {
        return await Promise.race([
            fetch(url, {
                ...options,
                signal: controller.signal,
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                }
            }),
            timeoutPromise
        ]);
    } finally {
        clearTimeout(timeoutId);
    }
}

/**
 * Switch to fallback API provider
 */
function switchApiProvider() {
    const providers = Object.keys(API_CONFIG);
    const currentIndex = providers.indexOf(currentApiProvider);
    const nextIndex = (currentIndex + 1) % providers.length;
    currentApiProvider = providers[nextIndex];
    console.log(`Switched to API provider: ${currentApiProvider}`);
}

/**
 * Fetch jobs from the current API provider
 * @param {Object} params - Search parameters
 * @returns {Promise<Array>} Array of normalized job objects
 */
export async function fetchJobs(params = {}) {
    const { keyword, location, employmentType, page = 1 } = params;
    const providerOrder = currentApiProvider === 'remotive' ? ['remotive'] : ['arbeitnow', 'remotive'];

    for (const provider of providerOrder) {
        try {
            currentApiProvider = provider;
            let jobs = [];
            
            if (provider === 'arbeitnow') {
                const data = await fetchWithRetry(API_CONFIG.arbeitnow.baseUrl + API_CONFIG.arbeitnow.endpoints.jobs);
                jobs = data.data || [];
                jobs = jobs.map(job => normalizeJobData(job, 'arbeitnow'));
            } else if (provider === 'remotive') {
                let endpoint = API_CONFIG.remotive.endpoints.jobs;
                
                if (keyword) {
                    endpoint = API_CONFIG.remotive.endpoints.search + encodeURIComponent(keyword);
                }
                
                const data = await fetchWithRetry(API_CONFIG.remotive.baseUrl + endpoint);
                jobs = data.jobs || [];
                jobs = jobs.map(job => normalizeJobData(job, 'remotive'));
            }
            
            jobs = filterJobs(jobs, { keyword, location, employmentType });
            
            const pageSize = 12;
            const startIndex = (page - 1) * pageSize;
            const paginatedJobs = jobs.slice(startIndex, startIndex + pageSize);
            
            return {
                jobs: paginatedJobs,
                total: jobs.length,
                page,
                pageSize,
                totalPages: Math.ceil(jobs.length / pageSize)
            };
        } catch (error) {
            console.error(`Error fetching from ${provider}:`, error);
        }
    }

    console.warn('All APIs failed, returning mock data');
    return getMockJobs(params);
}

/**
 * Filter jobs based on search criteria
 * @param {Array} jobs - Array of job objects
 * @param {Object} filters - Filter criteria
 * @returns {Array} Filtered jobs
 */
function filterJobs(jobs, filters) {
    const { keyword, location, employmentType } = filters;
    
    return jobs.filter(job => {
        // Keyword filter
        if (keyword) {
            const searchLower = keyword.toLowerCase();
            const matchesKeyword = 
                job.title.toLowerCase().includes(searchLower) ||
                job.company.toLowerCase().includes(searchLower) ||
                job.description.toLowerCase().includes(searchLower) ||
                job.tags.some(tag => tag.toLowerCase().includes(searchLower));
            
            if (!matchesKeyword) return false;
        }
        
        // Location filter
        if (location) {
            const locationLower = location.toLowerCase();
            const matchesLocation = 
                job.location.toLowerCase().includes(locationLower);
            
            if (!matchesLocation) return false;
        }
        
        // Employment type filter
        if (employmentType) {
            const typeLower = employmentType.toLowerCase();
            const matchesType = 
                job.employmentType.toLowerCase().includes(typeLower) ||
                (typeLower === 'remote' && job.remote);
            
            if (!matchesType) return false;
        }
        
        return true;
    });
}

/**
 * Fetch a single job by ID
 * @param {string} jobId - Job ID
 * @returns {Promise<Object|null>} Job object or null
 */
export async function fetchJobById(jobId) {
    try {
        const { jobs } = await fetchJobs();
        return jobs.find(job => job.id === jobId) || null;
    } catch (error) {
        console.error('Error fetching job by ID:', error);
        return null;
    }
}

/**
 * Fetch company information
 * @param {string} companyName - Company name
 * @returns {Promise<Object>} Company information
 */
export async function fetchCompanyInfo(companyName) {
    try {
        const { jobs } = await fetchJobs();
        const companyJobs = jobs.filter(job => 
            job.company.toLowerCase() === companyName.toLowerCase()
        );
        
        if (companyJobs.length === 0) {
            return null;
        }
        
        const firstJob = companyJobs[0];
        
        return {
            name: firstJob.company,
            logo: firstJob.logo,
            industry: firstJob.industry,
            location: firstJob.location,
            website: firstJob.url,
            description: `${firstJob.company} is a company in the ${firstJob.industry} industry. They are currently hiring for multiple positions.`,
            jobs: companyJobs,
            stats: {
                industry: firstJob.industry,
                size: '100-500 employees',
                founded: '2010',
                openPositions: companyJobs.length
            }
        };
    } catch (error) {
        console.error('Error fetching company info:', error);
        return null;
    }
}

/**
 * Get mock jobs for demo/fallback purposes
 * @param {Object} params - Search parameters
 * @returns {Promise<Object>} Mock job data
 */
function getMockJobs(params = {}) {
    const mockJobs = [
        {
            id: 'mock-1',
            title: 'Senior Frontend Developer',
            company: 'TechCorp',
            location: 'San Francisco, CA',
            description: 'We are looking for an experienced Frontend Developer to join our team. You will be responsible for building and maintaining user interfaces for our web applications.',
            salary: '$120,000 - $160,000',
            employmentType: 'Full-time',
            postedDate: new Date().toISOString(),
            url: '#',
            logo: null,
            tags: ['React', 'JavaScript', 'CSS', 'HTML'],
            remote: true,
            industry: 'Technology',
            requirements: ['5+ years of experience', 'React expertise', 'Strong CSS skills']
        },
        {
            id: 'mock-2',
            title: 'Product Designer',
            company: 'DesignHub',
            location: 'New York, NY',
            description: 'Join our design team to create beautiful and intuitive user experiences. You will work closely with product managers and engineers.',
            salary: '$100,000 - $140,000',
            employmentType: 'Full-time',
            postedDate: new Date(Date.now() - 86400000).toISOString(),
            url: '#',
            logo: null,
            tags: ['UI/UX', 'Figma', 'Design Systems'],
            remote: false,
            industry: 'Design',
            requirements: ['3+ years of experience', 'Figma proficiency', 'Portfolio required']
        },
        {
            id: 'mock-3',
            title: 'Backend Engineer',
            company: 'DataSystems',
            location: 'Remote',
            description: 'Build scalable backend services and APIs. Work with modern technologies and contribute to our cloud infrastructure.',
            salary: '$130,000 - $170,000',
            employmentType: 'Full-time',
            postedDate: new Date(Date.now() - 172800000).toISOString(),
            url: '#',
            logo: null,
            tags: ['Node.js', 'Python', 'AWS', 'Databases'],
            remote: true,
            industry: 'Technology',
            requirements: ['4+ years of experience', 'Cloud experience', 'Database design']
        },
        {
            id: 'mock-4',
            title: 'Marketing Manager',
            company: 'GrowthLabs',
            location: 'Austin, TX',
            description: 'Lead our marketing initiatives and drive growth. You will manage campaigns, analyze metrics, and develop marketing strategies.',
            salary: '$90,000 - $120,000',
            employmentType: 'Full-time',
            postedDate: new Date(Date.now() - 259200000).toISOString(),
            url: '#',
            logo: null,
            tags: ['Digital Marketing', 'SEO', 'Analytics'],
            remote: true,
            industry: 'Marketing',
            requirements: ['5+ years of experience', 'Data-driven mindset', 'Leadership skills']
        },
        {
            id: 'mock-5',
            title: 'Junior Developer',
            company: 'StartupXYZ',
            location: 'Seattle, WA',
            description: 'Great opportunity for a junior developer to learn and grow. You will work on various projects and receive mentorship.',
            salary: '$60,000 - $80,000',
            employmentType: 'Full-time',
            postedDate: new Date(Date.now() - 345600000).toISOString(),
            url: '#',
            logo: null,
            tags: ['JavaScript', 'Learning', 'Growth'],
            remote: false,
            industry: 'Technology',
            requirements: ['1+ years of experience', 'Eager to learn', 'Team player']
        },
        {
            id: 'mock-6',
            title: 'DevOps Engineer',
            company: 'CloudTech',
            location: 'Remote',
            description: 'Manage our cloud infrastructure and CI/CD pipelines. Ensure high availability and security of our systems.',
            salary: '$140,000 - $180,000',
            employmentType: 'Full-time',
            postedDate: new Date(Date.now() - 432000000).toISOString(),
            url: '#',
            logo: null,
            tags: ['DevOps', 'AWS', 'Kubernetes', 'CI/CD'],
            remote: true,
            industry: 'Technology',
            requirements: ['5+ years of experience', 'Cloud certification preferred', 'Automation skills']
        }
    ];
    
    // Apply filters
    const filteredJobs = filterJobs(mockJobs, params);
    
    return {
        jobs: filteredJobs,
        total: filteredJobs.length,
        page: 1,
        pageSize: 12,
        totalPages: 1
    };
}

/**
 * Get search suggestions
 * @param {string} query - Search query
 * @returns {Promise<Array>} Array of suggestions
 */
export async function getSearchSuggestions(query) {
    if (!query || query.length < 2) {
        return [];
    }
    
    try {
        const { jobs } = await fetchJobs({ keyword: query });
        
        // Extract unique suggestions
        const suggestions = new Set();
        
        jobs.slice(0, 10).forEach(job => {
            if (job.title.toLowerCase().includes(query.toLowerCase())) {
                suggestions.add(job.title);
            }
            if (job.company.toLowerCase().includes(query.toLowerCase())) {
                suggestions.add(job.company);
            }
        });
        
        return Array.from(suggestions).slice(0, 5);
    } catch (error) {
        console.error('Error fetching suggestions:', error);
        return [];
    }
}

/**
 * Get current API provider
 * @returns {string} Current API provider name
 */
export function getCurrentApiProvider() {
    return currentApiProvider;
}

/**
 * Set API provider manually
 * @param {string} provider - API provider name
 */
export function setApiProvider(provider) {
    if (API_CONFIG[provider]) {
        currentApiProvider = provider;
    }
}
