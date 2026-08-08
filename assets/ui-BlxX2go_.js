(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function o(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=o(r);fetch(r.href,s)}})();const B="modulepreload",M=function(e){return"/WDD330_CareerConnect/"+e},C={},x=function(t,o,i){let r=Promise.resolve();if(o&&o.length>0){document.getElementsByTagName("link");const n=document.querySelector("meta[property=csp-nonce]"),a=(n==null?void 0:n.nonce)||(n==null?void 0:n.getAttribute("nonce"));r=Promise.allSettled(o.map(d=>{if(d=M(d),d in C)return;C[d]=!0;const f=d.endsWith(".css"),l=f?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${l}`))return;const v=document.createElement("link");if(v.rel=f?"stylesheet":B,f||(v.as="script"),v.crossOrigin="",v.href=d,a&&v.setAttribute("nonce",a),document.head.appendChild(v),f)return new Promise((b,I)=>{v.addEventListener("load",b),v.addEventListener("error",()=>I(new Error(`Unable to preload CSS for ${d}`)))})}))}function s(n){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=n,window.dispatchEvent(a),!a.defaultPrevented)throw n}return r.then(n=>{for(const a of n||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},m={FAVORITES:"careerconnect_favorites",SEARCH_HISTORY:"careerconnect_search_history",THEME:"careerconnect_theme",RECENTLY_VIEWED:"careerconnect_recently_viewed",FILTERS:"careerconnect_filters"},h={favorites:[],searchHistory:[],theme:"light",recentlyViewed:[],filters:{}};function w(e,t=null){try{const o=localStorage.getItem(e);return o===null?t:JSON.parse(o)}catch(o){return console.error(`Error reading from Local Storage (${e}):`,o),t}}function p(e,t){try{return localStorage.setItem(e,JSON.stringify(t)),!0}catch(o){return console.error(`Error writing to Local Storage (${e}):`,o),!1}}function E(){return w(m.FAVORITES,h.favorites)}function A(e){try{const t=E();return t.some(i=>i.id===e.id)?!1:(e.addedAt=new Date().toISOString(),t.unshift(e),t.length>50&&t.pop(),p(m.FAVORITES,t))}catch(t){return console.error("Error adding favorite:",t),!1}}function T(e){try{const o=E().filter(i=>i.id!==e);return p(m.FAVORITES,o)}catch(t){return console.error("Error removing favorite:",t),!1}}function g(e){return E().some(o=>o.id===e)}function j(){return p(m.FAVORITES,h.favorites)}function P(){return E().length}function V(){return w(m.SEARCH_HISTORY,h.searchHistory)}function Z(e){try{const o=V().filter(i=>i.keyword!==e.keyword||i.location!==e.location);return e.timestamp=new Date().toISOString(),o.unshift(e),o.length>20&&o.pop(),p(m.SEARCH_HISTORY,o)}catch(t){return console.error("Error adding search history:",t),!1}}function _(){return w(m.RECENTLY_VIEWED,h.recentlyViewed)}function U(e){try{const o=_().filter(i=>i.id!==e.id);return e.viewedAt=new Date().toISOString(),o.unshift(e),o.length>10&&o.pop(),p(m.RECENTLY_VIEWED,o)}catch(t){return console.error("Error adding recently viewed:",t),!1}}function Y(){return p(m.RECENTLY_VIEWED,h.recentlyViewed)}function z(){return w(m.FILTERS,h.filters)}function W(e){return p(m.FILTERS,e)}function K(){return p(m.FILTERS,h.filters)}function R(){try{const e="__storage_test__";return localStorage.setItem(e,e),localStorage.removeItem(e),!0}catch{return!1}}function G(){if(!R()){console.warn("Local Storage is not available");return}Object.entries(m).forEach(([e,t])=>{if(localStorage.getItem(t)===null){const o=h[e.toLowerCase()]||null;o!==null&&p(t,o)}})}function u(e,t="info",o=3e3){const i=document.getElementById("toastContainer");if(!i)return;const r=document.createElement("div");r.className=`toast ${t}`,r.setAttribute("role","alert");const s=D(t);r.innerHTML=`
        <div class="toast-icon">
            ${s}
        </div>
        <div class="toast-message">${e}</div>
        <button class="toast-close" aria-label="Close notification">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
        </button>
    `,i.appendChild(r);const n=setTimeout(()=>{L(r)},o);r.querySelector(".toast-close").addEventListener("click",()=>{clearTimeout(n),L(r)})}function D(e){const t={success:`<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM8 15L3 10L4.41 8.59L8 12.17L15.59 4.58L17 6L8 15Z" fill="currentColor"/>
        </svg>`,error:`<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM11 15H9V13H11V15ZM11 11H9V5H11V11Z" fill="currentColor"/>
        </svg>`,info:`<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM11 15H9V9H11V15ZM11 7H9V5H11V7Z" fill="currentColor"/>
        </svg>`};return t[e]||t.info}function L(e){e.style.animation="toast-out 0.3s ease forwards",setTimeout(()=>{e.remove()},300)}function X(){const e=document.getElementById("loadingSpinner");e&&(e.classList.add("active"),e.setAttribute("aria-hidden","false"))}function Q(){const e=document.getElementById("loadingSpinner");e&&(e.classList.remove("active"),e.setAttribute("aria-hidden","true"))}function ee(e,t=!0){const o=document.createElement("div");o.className="job-card fade-in",o.setAttribute("role","article"),o.setAttribute("tabindex","0");const i=g(e.id),r=e.logo||F(e.company),s=$(e.postedDate);if(o.innerHTML=`
        <div class="job-card-header">
            <img 
                src="${r}" 
                alt="${e.company} logo" 
                class="job-card-logo"
                onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2248%22 height=%2248%22 viewBox=%220 0 48 48%22%3E%3Crect width=%2248%22 height=%2248%22 fill=%22%23E5F0FF%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22Arial%22 font-size=%2220%22 fill=%22%230F62FE%22%3E${e.company.charAt(0).toUpperCase()}%3C/text%3E%3C/svg%3E'"
            >
            <div>
                <h3 class="job-card-title">${c(e.title)}</h3>
                <p class="job-card-company">${c(e.company)}</p>
            </div>
        </div>
        <div class="job-card-body">
            <p class="job-card-description">${c(q(e.description,120))}</p>
            <div class="job-card-tags">
                <span class="job-card-tag">${c(e.employmentType)}</span>
                ${e.remote?'<span class="job-card-tag">Remote</span>':""}
            </div>
        </div>
        <div class="job-card-footer">
            <span class="job-card-salary">${c(e.salary)}</span>
            <span class="job-card-posted">${s}</span>
            ${t?`
                <button class="bookmark-button ${i?"bookmarked":""}" 
                        data-job-id="${e.id}" 
                        aria-label="${i?"Remove from favorites":"Add to favorites"}"
                        aria-pressed="${i}">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 5C5 3.34315 6.34315 2 8 2H12C13.6569 2 15 3.34315 15 5V18L10 15L5 18V5Z" 
                              stroke="currentColor" 
                              stroke-width="2" 
                              stroke-linecap="round" 
                              stroke-linejoin="round"
                              fill="${i?"currentColor":"none"}"/>
                    </svg>
                </button>
            `:""}
        </div>
    `,o.addEventListener("click",n=>{n.target.closest(".bookmark-button")||S(e)}),o.addEventListener("keydown",n=>{n.key==="Enter"&&!n.target.closest(".bookmark-button")&&S(e)}),t){const n=o.querySelector(".bookmark-button");n.addEventListener("click",a=>{a.stopPropagation(),O(e.id,n)})}return o}function F(e){return`data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"%3E%3Crect width="48" height="48" fill="%23E5F0FF"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="20" fill="%230F62FE"%3E${e.charAt(0).toUpperCase()}%3C/text%3E%3C/svg%3E`}async function O(e,t){try{const{fetchJobById:o}=await x(async()=>{const{fetchJobById:r}=await import("./api-CUxPOO9b.js");return{fetchJobById:r}},[]),i=await o(e);if(!i){u("Job not found","error");return}g(e)?(T(e),t.classList.remove("bookmarked"),t.setAttribute("aria-pressed","false"),t.setAttribute("aria-label","Add to favorites"),t.querySelector("svg").setAttribute("fill","none"),u("Removed from favorites","info")):(A(i),t.classList.add("bookmarked"),t.setAttribute("aria-pressed","true"),t.setAttribute("aria-label","Remove from favorites"),t.querySelector("svg").setAttribute("fill","currentColor"),u("Added to favorites","success"))}catch(o){console.error("Error toggling bookmark:",o),u("Error updating favorites","error")}}function S(e){sessionStorage.setItem("currentJob",JSON.stringify(e)),H(e)}function H(e){const t=document.getElementById("jobModal"),o=document.getElementById("modalBody");if(!t||!o)return;const i=e.logo||F(e.company),r=$(e.postedDate);o.innerHTML=`
        <div class="job-detail-header">
            <img 
                src="${i}" 
                alt="${e.company} logo" 
                class="job-detail-logo"
                onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22 viewBox=%220 0 80 80%22%3E%3Crect width=%2280%22 height=%2280%22 fill=%22%23E5F0FF%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22Arial%22 font-size=%2236%22 fill=%22%230F62FE%22%3E${e.company.charAt(0).toUpperCase()}%3C/text%3E%3C/svg%3E'"
            >
            <div class="job-detail-title-section">
                <h2 class="job-detail-title">${c(e.title)}</h2>
                <p class="job-detail-company">${c(e.company)}</p>
                <div class="job-detail-meta">
                    <div class="job-detail-meta-item">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1Z" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M8 5V8L10 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>${r}</span>
                    </div>
                    <div class="job-detail-meta-item">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 1L3 5V11C3 11.5304 3.21071 12.0391 3.58579 12.4142C3.96086 12.7893 4.46957 13 5 13H11C11.5304 13 12.0391 12.7893 12.4142 12.4142C12.7893 12.0391 13 11.5304 13 11V5L8 1Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>${c(e.location)}</span>
                    </div>
                    <div class="job-detail-meta-item">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 13C10.7614 13 13 10.7614 13 8C13 5.23858 10.7614 3 8 3C5.23858 3 3 5.23858 3 8C3 10.7614 5.23858 13 8 13Z" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M8 5V8L10 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>${c(e.employmentType)}</span>
                    </div>
                    <div class="job-detail-meta-item">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1Z" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M8 4V8L11 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>${c(e.salary)}</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="job-detail-section">
            <h3 class="job-detail-section-title">Description</h3>
            <div class="job-detail-description">
                ${c(e.description)}
            </div>
        </div>
        
        ${e.tags&&e.tags.length>0?`
        <div class="job-detail-section">
            <h3 class="job-detail-section-title">Tags</h3>
            <div class="job-detail-tags">
                ${e.tags.map(l=>`<span class="job-detail-tag">${c(l)}</span>`).join("")}
            </div>
        </div>
        `:""}
        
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
                    <button type="button" class="job-detail-button secondary" id="modalBookmarkButton" data-job-id="${e.id}">
                        ${g(e.id)?"Remove from Favorites":"Add to Favorites"}
                    </button>
                </div>
            </form>
        </div>
    `;const s=o.querySelector("#modalBookmarkButton");s&&s.addEventListener("click",async()=>{try{const{fetchJobById:l}=await x(async()=>{const{fetchJobById:b}=await import("./api-CUxPOO9b.js");return{fetchJobById:b}},[]),v=await l(e.id);if(!v){u("Job not found","error");return}g(e.id)?(T(e.id),s.textContent="Add to Favorites",u("Removed from favorites","info")):(A(v),s.textContent="Remove from Favorites",u("Added to favorites","success"))}catch(l){console.error("Error toggling bookmark:",l),u("Error updating favorites","error")}});const n=o.querySelector("#applicationForm");n&&n.addEventListener("submit",l=>{l.preventDefault(),N(e,n)}),t.classList.add("active"),document.body.style.overflow="hidden";const a=t.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),d=a[0],f=a[a.length-1];d.focus(),t.addEventListener("keydown",l=>{l.key==="Tab"&&(l.shiftKey?document.activeElement===d&&(l.preventDefault(),f.focus()):document.activeElement===f&&(l.preventDefault(),d.focus())),l.key==="Escape"&&y()})}function y(){const e=document.getElementById("jobModal");e&&(e.classList.remove("active"),document.body.style.overflow="")}function N(e,t){const o=new FormData(t),i=o.get("cv"),r=o.get("firstName"),s=o.get("lastName"),n=o.get("email"),a=o.get("country");if(!r||!s||!n||!a||!i.name){u("Please fill in all required fields","error");return}const d={jobId:e.id,jobTitle:e.title,company:e.company,firstName:r,lastName:s,email:n,country:a,coverLetter:o.get("coverLetter")||"",cvFileName:i.name,cvFileSize:i.size,cvFileType:i.type,submittedAt:new Date().toISOString()};try{const f=JSON.parse(localStorage.getItem("careerconnect_applications")||"[]");f.push(d),localStorage.setItem("careerconnect_applications",JSON.stringify(f)),u("Application submitted successfully!","success"),t.reset(),setTimeout(()=>{y()},1500)}catch(f){console.error("Error saving application:",f),u("Error submitting application","error")}}function te(){const e=document.getElementById("jobModal"),t=document.getElementById("modalClose"),o=document.getElementById("modalOverlay");e&&(t&&t.addEventListener("click",y),o&&o.addEventListener("click",y))}function oe(e,t,o,i=null,r=null){e.innerHTML=`
        <div class="empty-state">
            <svg class="empty-icon" width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="28" stroke="#E0E0E0" stroke-width="4"/>
                <path d="M32 20V32M32 44V44.01" stroke="#E0E0E0" stroke-width="4" stroke-linecap="round"/>
            </svg>
            <h3 class="empty-title">${c(t)}</h3>
            <p class="empty-text">${c(o)}</p>
            ${i?`<button class="btn btn-primary" id="emptyAction">${c(i)}</button>`:""}
        </div>
    `,i&&r&&e.querySelector("#emptyAction").addEventListener("click",r)}function re(e){const t=e.querySelector(".empty-state");t&&t.remove()}function ie(e,t=3){const o=Array(t).fill(0).map(()=>`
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
    `).join("");e.innerHTML=o}function ne(e){e.querySelectorAll(".skeleton").forEach(o=>o.remove())}function k(e){document.documentElement.setAttribute("data-theme",e),document.body.classList.remove("light-theme","dark-theme"),document.body.classList.add(`${e}-theme`)}function se(){const e=localStorage.getItem("careerconnect_theme");if(e)k(e);else{const t=window.matchMedia("(prefers-color-scheme: dark)").matches;k(t?"dark":"light")}}function ae(e){e&&e.addEventListener("click",()=>{const o=(document.documentElement.getAttribute("data-theme")||"light")==="light"?"dark":"light";k(o),localStorage.setItem("careerconnect_theme",o),u(`${o.charAt(0).toUpperCase()+o.slice(1)} mode enabled`,"info")})}function c(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML}function q(e,t){return e.length<=t?e:e.slice(0,t).trim()+"..."}function $(e){const t=new Date(e),i=new Date-t,r=Math.floor(i/1e3),s=Math.floor(r/60),n=Math.floor(s/60),a=Math.floor(n/24);return a>30?t.toLocaleDateString():a>0?`${a} day${a>1?"s":""} ago`:n>0?`${n} hour${n>1?"s":""} ago`:s>0?`${s} minute${s>1?"s":""} ago`:"Just now"}function le(e,t=300){let o;return function(...r){const s=()=>{clearTimeout(o),e(...r)};clearTimeout(o),o=setTimeout(s,t)}}async function J(e){try{return await navigator.clipboard.writeText(e),u("Copied to clipboard","success"),!0}catch(t){return console.error("Error copying to clipboard:",t),u("Failed to copy","error"),!1}}async function ce(e){if(navigator.share)try{return await navigator.share(e),!0}catch(t){return t.name!=="AbortError"&&console.error("Error sharing:",t),!1}else return await J(e.url||e.title)}export{u as a,X as b,oe as c,ie as d,ne as e,U as f,ee as g,Q as h,se as i,ce as j,E as k,re as l,te as m,P as n,j as o,Y as p,_ as q,G as r,ae as s,Z as t,V as u,le as v,K as w,z as x,W as y};
//# sourceMappingURL=ui-BlxX2go_.js.map
