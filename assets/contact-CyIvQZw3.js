import{i as a,s as i,a as n}from"./ui-BlxX2go_.js";const o=document.getElementById("contactForm");function r(){a();const e=document.getElementById("themeToggle");e&&i(e),l()}function l(){o&&o.addEventListener("submit",c)}function c(e){e.preventDefault();const t=new FormData(o),s={firstName:t.get("firstName"),lastName:t.get("lastName"),email:t.get("email"),subject:t.get("subject"),message:t.get("message"),submittedAt:new Date().toISOString()};m(s)&&g(s)}function m(e){return!e.firstName||!e.lastName||!e.email||!e.subject||!e.message?(n("Please fill in all required fields","error"),!1):/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email)?e.message.length<10?(n("Message must be at least 10 characters long","error"),!1):!0:(n("Please enter a valid email address","error"),!1)}function g(e){const t=o.querySelector(".contact-submit-button");t.disabled=!0,t.textContent="Sending...",setTimeout(()=>{try{const s=JSON.parse(localStorage.getItem("careerconnect_contact")||"[]");s.push(e),localStorage.setItem("careerconnect_contact",JSON.stringify(s)),n("Message sent successfully! We'll get back to you soon.","success"),o.reset(),t.disabled=!1,t.innerHTML=`
                Send Message
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            `}catch(s){console.error("Error submitting contact form:",s),n("Error sending message. Please try again.","error"),t.disabled=!1,t.innerHTML=`
                Send Message
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            `}},1500)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",r):r();
//# sourceMappingURL=contact-CyIvQZw3.js.map
