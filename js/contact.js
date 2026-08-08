/**
 * Contact Module - Contact Page Functionality
 * 
 * This module handles the contact page functionality including
 * form validation, submission, and user feedback.
 */

import { showToast, initializeTheme, setupThemeToggle } from './ui.js';

// DOM Elements
const contactForm = document.getElementById('contactForm');

/**
 * Initialize contact page
 */
function initializeContactPage() {
    initializeTheme();
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        setupThemeToggle(themeToggle);
    }
    setupContactForm();
}

/**
 * Setup contact form
 */
function setupContactForm() {
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', handleContactSubmit);
}

/**
 * Handle contact form submission
 * @param {Event} e - Submit event
 */
function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const contactData = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        submittedAt: new Date().toISOString()
    };
    
    // Validate form data
    if (!validateContactForm(contactData)) {
        return;
    }
    
    // Simulate form submission (in a real app, this would send to a server)
    submitContactForm(contactData);
}

/**
 * Validate contact form data
 * @param {Object} data - Form data
 * @returns {boolean} Validation result
 */
function validateContactForm(data) {
    if (!data.firstName || !data.lastName || !data.email || !data.subject || !data.message) {
        showToast('Please fill in all required fields', 'error');
        return false;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showToast('Please enter a valid email address', 'error');
        return false;
    }
    
    // Validate message length
    if (data.message.length < 10) {
        showToast('Message must be at least 10 characters long', 'error');
        return false;
    }
    
    return true;
}

/**
 * Submit contact form
 * @param {Object} data - Form data
 */
function submitContactForm(data) {
    // Disable submit button to prevent double submission
    const submitButton = contactForm.querySelector('.contact-submit-button');
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    
    // Simulate API call delay
    setTimeout(() => {
        try {
            // Store contact message in localStorage
            const contactMessages = JSON.parse(localStorage.getItem('careerconnect_contact') || '[]');
            contactMessages.push(data);
            localStorage.setItem('careerconnect_contact', JSON.stringify(contactMessages));
            
            // Show success message
            showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Re-enable submit button
            submitButton.disabled = false;
            submitButton.innerHTML = `
                Send Message
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            `;
        } catch (error) {
            console.error('Error submitting contact form:', error);
            showToast('Error sending message. Please try again.', 'error');
            
            // Re-enable submit button
            submitButton.disabled = false;
            submitButton.innerHTML = `
                Send Message
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            `;
        }
    }, 1500);
}

// Initialize contact page when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeContactPage);
} else {
    initializeContactPage();
}