(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function o(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(n){if(n.ep)return;n.ep=!0;const s=o(n);fetch(n.href,s)}})();const b={arbeitnow:{baseUrl:"https://www.arbeitnow.com/api/job-board-api",endpoints:{jobs:"/jobs",recent:"/jobs?page=1"}},remotive:{baseUrl:"https://remotive.com/api",endpoints:{jobs:"/remote-jobs",search:"/remote-jobs?search="}}};let E="arbeitnow";function B(e,t){switch(t){case"arbeitnow":return{id:e.slug||D(e),title:e.title||"Untitled Position",company:e.company_name||"Unknown Company",location:e.location||"Remote",description:e.description||"No description available",salary:e.salary||"Not specified",employmentType:e.job_type||"Full-time",postedDate:e.publication_date||new Date().toISOString(),url:e.url||"#",logo:e.company_logo||null,tags:e.tags||[],remote:e.remote||!1,industry:"Technology",requirements:e.requirements||[]};case"remotive":return{id:e.id||D(e),title:e.title||"Untitled Position",company:e.company_name||"Unknown Company",location:e.candidate_required_location||"Remote",description:e.description||"No description available",salary:e.salary||"Not specified",employmentType:e.job_type||"Full-time",postedDate:e.publication_date||new Date().toISOString(),url:e.url||"#",logo:e.company_logo||null,tags:e.tags||[],remote:!0,industry:e.category||"Technology",requirements:[]};default:return{id:D(e),title:e.title||"Untitled Position",company:e.company||"Unknown Company",location:e.location||"Not specified",description:e.description||"No description available",salary:e.salary||"Not specified",employmentType:e.type||"Full-time",postedDate:e.date||new Date().toISOString(),url:e.url||"#",logo:e.logo||null,tags:e.tags||[],remote:!1,industry:"Technology",requirements:[]}}}function D(e){return`${e.company}-${e.title}-${Date.now()}`.replace(/\s+/g,"-").toLowerCase()}async function O(e,t={},o=1,r=1500){for(let n=0;n<o;n++)try{const s=await X(e,t,r);if(!s.ok)throw new Error(`HTTP error! status: ${s.status}`);return await s.json()}catch(s){if(n===o-1)throw s;await new Promise(i=>setTimeout(i,500))}}async function X(e,t={},o){const r=new AbortController;let n;const s=new Promise((i,a)=>{n=setTimeout(()=>{r.abort(),a(new Error(`Request timed out after ${o}ms`))},o)});try{return await Promise.race([fetch(e,{...t,signal:r.signal,headers:{"Content-Type":"application/json",...t.headers}}),s])}finally{clearTimeout(n)}}async function f(e={}){const{keyword:t,location:o,employmentType:r,page:n=1}=e,s=E==="remotive"?["remotive"]:["arbeitnow","remotive"];for(const i of s)try{E=i;let a=[];if(i==="arbeitnow")a=(await O(b.arbeitnow.baseUrl+b.arbeitnow.endpoints.jobs)).data||[],a=a.map(h=>B(h,"arbeitnow"));else if(i==="remotive"){let u=b.remotive.endpoints.jobs;t&&(u=b.remotive.endpoints.search+encodeURIComponent(t)),a=(await O(b.remotive.baseUrl+u)).jobs||[],a=a.map(A=>B(A,"remotive"))}a=R(a,{keyword:t,location:o,employmentType:r});const l=12,d=(n-1)*l;return{jobs:a.slice(d,d+l),total:a.length,page:n,pageSize:l,totalPages:Math.ceil(a.length/l)}}catch(a){console.error(`Error fetching from ${i}:`,a)}return console.warn("All APIs failed, returning mock data"),te(e)}function R(e,t){const{keyword:o,location:r,employmentType:n}=t;return e.filter(s=>{if(o){const i=o.toLowerCase();if(!(s.title.toLowerCase().includes(i)||s.company.toLowerCase().includes(i)||s.description.toLowerCase().includes(i)||s.tags.some(l=>l.toLowerCase().includes(i))))return!1}if(r){const i=r.toLowerCase();if(!s.location.toLowerCase().includes(i))return!1}if(n){const i=n.toLowerCase();if(!(s.employmentType.toLowerCase().includes(i)||i==="remote"&&s.remote))return!1}return!0})}async function Q(e){try{const{jobs:t}=await f();return t.find(o=>o.id===e)||null}catch(t){return console.error("Error fetching job by ID:",t),null}}async function ee(e){try{const{jobs:t}=await f(),o=t.filter(n=>n.company.toLowerCase()===e.toLowerCase());if(o.length===0)return null;const r=o[0];return{name:r.company,logo:r.logo,industry:r.industry,location:r.location,website:r.url,description:`${r.company} is a company in the ${r.industry} industry. They are currently hiring for multiple positions.`,jobs:o,stats:{industry:r.industry,size:"100-500 employees",founded:"2010",openPositions:o.length}}}catch(t){return console.error("Error fetching company info:",t),null}}function te(e={}){const t=[{id:"mock-1",title:"Senior Frontend Developer",company:"TechCorp",location:"San Francisco, CA",description:"We are looking for an experienced Frontend Developer to join our team. You will be responsible for building and maintaining user interfaces for our web applications.",salary:"$120,000 - $160,000",employmentType:"Full-time",postedDate:new Date().toISOString(),url:"#",logo:null,tags:["React","JavaScript","CSS","HTML"],remote:!0,industry:"Technology",requirements:["5+ years of experience","React expertise","Strong CSS skills"]},{id:"mock-2",title:"Product Designer",company:"DesignHub",location:"New York, NY",description:"Join our design team to create beautiful and intuitive user experiences. You will work closely with product managers and engineers.",salary:"$100,000 - $140,000",employmentType:"Full-time",postedDate:new Date(Date.now()-864e5).toISOString(),url:"#",logo:null,tags:["UI/UX","Figma","Design Systems"],remote:!1,industry:"Design",requirements:["3+ years of experience","Figma proficiency","Portfolio required"]},{id:"mock-3",title:"Backend Engineer",company:"DataSystems",location:"Remote",description:"Build scalable backend services and APIs. Work with modern technologies and contribute to our cloud infrastructure.",salary:"$130,000 - $170,000",employmentType:"Full-time",postedDate:new Date(Date.now()-1728e5).toISOString(),url:"#",logo:null,tags:["Node.js","Python","AWS","Databases"],remote:!0,industry:"Technology",requirements:["4+ years of experience","Cloud experience","Database design"]},{id:"mock-4",title:"Marketing Manager",company:"GrowthLabs",location:"Austin, TX",description:"Lead our marketing initiatives and drive growth. You will manage campaigns, analyze metrics, and develop marketing strategies.",salary:"$90,000 - $120,000",employmentType:"Full-time",postedDate:new Date(Date.now()-2592e5).toISOString(),url:"#",logo:null,tags:["Digital Marketing","SEO","Analytics"],remote:!0,industry:"Marketing",requirements:["5+ years of experience","Data-driven mindset","Leadership skills"]},{id:"mock-5",title:"Junior Developer",company:"StartupXYZ",location:"Seattle, WA",description:"Great opportunity for a junior developer to learn and grow. You will work on various projects and receive mentorship.",salary:"$60,000 - $80,000",employmentType:"Full-time",postedDate:new Date(Date.now()-3456e5).toISOString(),url:"#",logo:null,tags:["JavaScript","Learning","Growth"],remote:!1,industry:"Technology",requirements:["1+ years of experience","Eager to learn","Team player"]},{id:"mock-6",title:"DevOps Engineer",company:"CloudTech",location:"Remote",description:"Manage our cloud infrastructure and CI/CD pipelines. Ensure high availability and security of our systems.",salary:"$140,000 - $180,000",employmentType:"Full-time",postedDate:new Date(Date.now()-432e6).toISOString(),url:"#",logo:null,tags:["DevOps","AWS","Kubernetes","CI/CD"],remote:!0,industry:"Technology",requirements:["5+ years of experience","Cloud certification preferred","Automation skills"]}],o=R(t,e);return{jobs:o,total:o.length,page:1,pageSize:12,totalPages:1}}async function oe(e){if(!e||e.length<2)return[];try{const{jobs:t}=await f({keyword:e}),o=new Set;return t.slice(0,10).forEach(r=>{r.title.toLowerCase().includes(e.toLowerCase())&&o.add(r.title),r.company.toLowerCase().includes(e.toLowerCase())&&o.add(r.company)}),Array.from(o).slice(0,5)}catch(t){return console.error("Error fetching suggestions:",t),[]}}function re(){return E}function ne(e){b[e]&&(E=e)}const q=Object.freeze(Object.defineProperty({__proto__:null,fetchCompanyInfo:ee,fetchJobById:Q,fetchJobs:f,getCurrentApiProvider:re,getSearchSuggestions:oe,setApiProvider:ne},Symbol.toStringTag,{value:"Module"})),C={FAVORITES:"careerconnect_favorites",SEARCH_HISTORY:"careerconnect_search_history",THEME:"careerconnect_theme",RECENTLY_VIEWED:"careerconnect_recently_viewed",FILTERS:"careerconnect_filters"},F={favorites:[],searchHistory:[],theme:"light",recentlyViewed:[],filters:{}};function U(e,t=null){try{const o=localStorage.getItem(e);return o===null?t:JSON.parse(o)}catch(o){return console.error(`Error reading from Local Storage (${e}):`,o),t}}function $(e,t){try{return localStorage.setItem(e,JSON.stringify(t)),!0}catch(o){return console.error(`Error writing to Local Storage (${e}):`,o),!1}}function M(){return U(C.FAVORITES,F.favorites)}function V(e){try{const t=M();return t.some(r=>r.id===e.id)?!1:(e.addedAt=new Date().toISOString(),t.unshift(e),t.length>50&&t.pop(),$(C.FAVORITES,t))}catch(t){return console.error("Error adding favorite:",t),!1}}function Z(e){try{const o=M().filter(r=>r.id!==e);return $(C.FAVORITES,o)}catch(t){return console.error("Error removing favorite:",t),!1}}function L(e){return M().some(o=>o.id===e)}function z(){return U(C.SEARCH_HISTORY,F.searchHistory)}function ie(e){try{const o=z().filter(r=>r.keyword!==e.keyword||r.location!==e.location);return e.timestamp=new Date().toISOString(),o.unshift(e),o.length>20&&o.pop(),$(C.SEARCH_HISTORY,o)}catch(t){return console.error("Error adding search history:",t),!1}}function se(){try{const e="__storage_test__";return localStorage.setItem(e,e),localStorage.removeItem(e),!0}catch{return!1}}function ae(){if(!se()){console.warn("Local Storage is not available");return}Object.entries(C).forEach(([e,t])=>{if(localStorage.getItem(t)===null){const o=F[e.toLowerCase()]||null;o!==null&&$(t,o)}})}const le="modulepreload",ce=function(e){return"/WDD330_CareerConnect/"+e},j={},Y=function(t,o,r){let n=Promise.resolve();if(o&&o.length>0){document.getElementsByTagName("link");const i=document.querySelector("meta[property=csp-nonce]"),a=(i==null?void 0:i.nonce)||(i==null?void 0:i.getAttribute("nonce"));n=Promise.allSettled(o.map(l=>{if(l=ce(l),l in j)return;j[l]=!0;const d=l.endsWith(".css"),c=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${c}`))return;const u=document.createElement("link");if(u.rel=d?"stylesheet":le,d||(u.as="script"),u.crossOrigin="",u.href=l,a&&u.setAttribute("nonce",a),document.head.appendChild(u),d)return new Promise((h,A)=>{u.addEventListener("load",h),u.addEventListener("error",()=>A(new Error(`Unable to preload CSS for ${l}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return n.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})};function m(e,t="info",o=3e3){const r=document.getElementById("toastContainer");if(!r)return;const n=document.createElement("div");n.className=`toast ${t}`,n.setAttribute("role","alert");const s=de(t);n.innerHTML=`
        <div class="toast-icon">
            ${s}
        </div>
        <div class="toast-message">${e}</div>
        <button class="toast-close" aria-label="Close notification">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
        </button>
    `,r.appendChild(n);const i=setTimeout(()=>{P(n)},o);n.querySelector(".toast-close").addEventListener("click",()=>{clearTimeout(i),P(n)})}function de(e){const t={success:`<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM8 15L3 10L4.41 8.59L8 12.17L15.59 4.58L17 6L8 15Z" fill="currentColor"/>
        </svg>`,error:`<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM11 15H9V13H11V15ZM11 11H9V5H11V11Z" fill="currentColor"/>
        </svg>`,info:`<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM11 15H9V9H11V15ZM11 7H9V5H11V7Z" fill="currentColor"/>
        </svg>`};return t[e]||t.info}function P(e){e.style.animation="toast-out 0.3s ease forwards",setTimeout(()=>{e.remove()},300)}function ue(){const e=document.getElementById("loadingSpinner");e&&(e.classList.add("active"),e.setAttribute("aria-hidden","false"))}function me(){const e=document.getElementById("loadingSpinner");e&&(e.classList.remove("active"),e.setAttribute("aria-hidden","true"))}function W(e,t=!0){const o=document.createElement("div");o.className="job-card fade-in",o.setAttribute("role","article"),o.setAttribute("tabindex","0");const r=L(e.id),n=e.logo||K(e.company),s=J(e.postedDate);if(o.innerHTML=`
        <div class="job-card-header">
            <img 
                src="${n}" 
                alt="${e.company} logo" 
                class="job-card-logo"
                onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2248%22 height=%2248%22 viewBox=%220 0 48 48%22%3E%3Crect width=%2248%22 height=%2248%22 fill=%22%23E5F0FF%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22Arial%22 font-size=%2220%22 fill=%22%230F62FE%22%3E${e.company.charAt(0).toUpperCase()}%3C/text%3E%3C/svg%3E'"
            >
            <div>
                <h3 class="job-card-title">${p(e.title)}</h3>
                <p class="job-card-company">${p(e.company)}</p>
            </div>
        </div>
        <div class="job-card-body">
            <p class="job-card-description">${p(we(e.description,120))}</p>
            <div class="job-card-tags">
                <span class="job-card-tag">${p(e.employmentType)}</span>
                ${e.remote?'<span class="job-card-tag">Remote</span>':""}
            </div>
        </div>
        <div class="job-card-footer">
            <span class="job-card-salary">${p(e.salary)}</span>
            <span class="job-card-posted">${s}</span>
            ${t?`
                <button class="bookmark-button ${r?"bookmarked":""}" 
                        data-job-id="${e.id}" 
                        aria-label="${r?"Remove from favorites":"Add to favorites"}"
                        aria-pressed="${r}">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 5C5 3.34315 6.34315 2 8 2H12C13.6569 2 15 3.34315 15 5V18L10 15L5 18V5Z" 
                              stroke="currentColor" 
                              stroke-width="2" 
                              stroke-linecap="round" 
                              stroke-linejoin="round"
                              fill="${r?"currentColor":"none"}"/>
                    </svg>
                </button>
            `:""}
        </div>
    `,o.addEventListener("click",i=>{i.target.closest(".bookmark-button")||H(e)}),o.addEventListener("keydown",i=>{i.key==="Enter"&&!i.target.closest(".bookmark-button")&&H(e)}),t){const i=o.querySelector(".bookmark-button");i.addEventListener("click",a=>{a.stopPropagation(),pe(e.id,i)})}return o}function K(e){return`data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"%3E%3Crect width="48" height="48" fill="%23E5F0FF"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="20" fill="%230F62FE"%3E${e.charAt(0).toUpperCase()}%3C/text%3E%3C/svg%3E`}async function pe(e,t){try{const{fetchJobById:o}=await Y(async()=>{const{fetchJobById:n}=await Promise.resolve().then(()=>q);return{fetchJobById:n}},void 0),r=await o(e);if(!r){m("Job not found","error");return}L(e)?(Z(e),t.classList.remove("bookmarked"),t.setAttribute("aria-pressed","false"),t.setAttribute("aria-label","Add to favorites"),t.querySelector("svg").setAttribute("fill","none"),m("Removed from favorites","info")):(V(r),t.classList.add("bookmarked"),t.setAttribute("aria-pressed","true"),t.setAttribute("aria-label","Remove from favorites"),t.querySelector("svg").setAttribute("fill","currentColor"),m("Added to favorites","success"))}catch(o){console.error("Error toggling bookmark:",o),m("Error updating favorites","error")}}function H(e){sessionStorage.setItem("currentJob",JSON.stringify(e)),ge(e)}function ge(e){const t=document.getElementById("jobModal"),o=document.getElementById("modalBody");if(!t||!o)return;const r=e.logo||K(e.company),n=J(e.postedDate);o.innerHTML=`
        <div class="job-detail-header">
            <img 
                src="${r}" 
                alt="${e.company} logo" 
                class="job-detail-logo"
                onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22 viewBox=%220 0 80 80%22%3E%3Crect width=%2280%22 height=%2280%22 fill=%22%23E5F0FF%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22Arial%22 font-size=%2236%22 fill=%22%230F62FE%22%3E${e.company.charAt(0).toUpperCase()}%3C/text%3E%3C/svg%3E'"
            >
            <div class="job-detail-title-section">
                <h2 class="job-detail-title">${p(e.title)}</h2>
                <p class="job-detail-company">${p(e.company)}</p>
                <div class="job-detail-meta">
                    <div class="job-detail-meta-item">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1Z" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M8 5V8L10 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>${n}</span>
                    </div>
                    <div class="job-detail-meta-item">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 1L3 5V11C3 11.5304 3.21071 12.0391 3.58579 12.4142C3.96086 12.7893 4.46957 13 5 13H11C11.5304 13 12.0391 12.7893 12.4142 12.4142C12.7893 12.0391 13 11.5304 13 11V5L8 1Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>${p(e.location)}</span>
                    </div>
                    <div class="job-detail-meta-item">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 13C10.7614 13 13 10.7614 13 8C13 5.23858 10.7614 3 8 3C5.23858 3 3 5.23858 3 8C3 10.7614 5.23858 13 8 13Z" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M8 5V8L10 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>${p(e.employmentType)}</span>
                    </div>
                    <div class="job-detail-meta-item">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1Z" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M8 4V8L11 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>${p(e.salary)}</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="job-detail-section">
            <h3 class="job-detail-section-title">Description</h3>
            <div class="job-detail-description">
                ${p(e.description)}
            </div>
        </div>
        
        ${e.tags&&e.tags.length>0?`
        <div class="job-detail-section">
            <h3 class="job-detail-section-title">Tags</h3>
            <div class="job-detail-tags">
                ${e.tags.map(c=>`<span class="job-detail-tag">${p(c)}</span>`).join("")}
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
                        ${L(e.id)?"Remove from Favorites":"Add to Favorites"}
                    </button>
                </div>
            </form>
        </div>
    `;const s=o.querySelector("#modalBookmarkButton");s&&s.addEventListener("click",async()=>{try{const{fetchJobById:c}=await Y(async()=>{const{fetchJobById:h}=await Promise.resolve().then(()=>q);return{fetchJobById:h}},void 0),u=await c(e.id);if(!u){m("Job not found","error");return}L(e.id)?(Z(e.id),s.textContent="Add to Favorites",m("Removed from favorites","info")):(V(u),s.textContent="Remove from Favorites",m("Added to favorites","success"))}catch(c){console.error("Error toggling bookmark:",c),m("Error updating favorites","error")}});const i=o.querySelector("#applicationForm");i&&i.addEventListener("submit",c=>{c.preventDefault(),fe(e,i)}),t.classList.add("active"),document.body.style.overflow="hidden";const a=t.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),l=a[0],d=a[a.length-1];l.focus(),t.addEventListener("keydown",c=>{c.key==="Tab"&&(c.shiftKey?document.activeElement===l&&(c.preventDefault(),d.focus()):document.activeElement===d&&(c.preventDefault(),l.focus())),c.key==="Escape"&&S()})}function S(){const e=document.getElementById("jobModal");e&&(e.classList.remove("active"),document.body.style.overflow="")}function fe(e,t){const o=new FormData(t),r=o.get("cv"),n=o.get("firstName"),s=o.get("lastName"),i=o.get("email"),a=o.get("country");if(!n||!s||!i||!a||!r.name){m("Please fill in all required fields","error");return}const l={jobId:e.id,jobTitle:e.title,company:e.company,firstName:n,lastName:s,email:i,country:a,coverLetter:o.get("coverLetter")||"",cvFileName:r.name,cvFileSize:r.size,cvFileType:r.type,submittedAt:new Date().toISOString()};try{const d=JSON.parse(localStorage.getItem("careerconnect_applications")||"[]");d.push(l),localStorage.setItem("careerconnect_applications",JSON.stringify(d)),m("Application submitted successfully!","success"),t.reset(),setTimeout(()=>{S()},1500)}catch(d){console.error("Error saving application:",d),m("Error submitting application","error")}}function he(){const e=document.getElementById("jobModal"),t=document.getElementById("modalClose"),o=document.getElementById("modalOverlay");e&&(t&&t.addEventListener("click",S),o&&o.addEventListener("click",S))}function G(e,t=3){const o=Array(t).fill(0).map(()=>`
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
    `).join("");e.innerHTML=o}function T(e){e.querySelectorAll(".skeleton").forEach(o=>o.remove())}function I(e){document.documentElement.setAttribute("data-theme",e),document.body.classList.remove("light-theme","dark-theme"),document.body.classList.add(`${e}-theme`)}function ve(){const e=localStorage.getItem("careerconnect_theme");if(e)I(e);else{const t=window.matchMedia("(prefers-color-scheme: dark)").matches;I(t?"dark":"light")}}function ye(e){e&&e.addEventListener("click",()=>{const o=(document.documentElement.getAttribute("data-theme")||"light")==="light"?"dark":"light";I(o),localStorage.setItem("careerconnect_theme",o),m(`${o.charAt(0).toUpperCase()+o.slice(1)} mode enabled`,"info")})}function p(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML}function we(e,t){return e.length<=t?e:e.slice(0,t).trim()+"..."}function J(e){const t=new Date(e),r=new Date-t,n=Math.floor(r/1e3),s=Math.floor(n/60),i=Math.floor(s/60),a=Math.floor(i/24);return a>30?t.toLocaleDateString():a>0?`${a} day${a>1?"s":""} ago`:i>0?`${i} hour${i>1?"s":""} ago`:s>0?`${s} minute${s>1?"s":""} ago`:"Just now"}function be(e,t=300){let o;return function(...n){const s=()=>{clearTimeout(o),e(...n)};clearTimeout(o),o=setTimeout(s,t)}}const _=document.getElementById("searchForm"),k=document.getElementById("searchKeyword"),ke=document.getElementById("searchLocation"),g=document.getElementById("searchSuggestions"),v=document.getElementById("featuredJobs"),y=document.getElementById("recentJobs"),Ce=document.querySelectorAll(".filter-chip");let w=[];function N(){ae(),ve();const e=document.getElementById("themeToggle");e&&ye(e),Ee(),Le(),Se(),he(),$e(),Ae()}function Ee(){_.addEventListener("submit",async e=>{e.preventDefault();const t=k.value.trim(),o=ke.value.trim();if(!t&&!o){m("Please enter a search term or location","info");return}ie({keyword:t,location:o});const r=new URLSearchParams;t&&r.append("keyword",t),o&&r.append("location",o),sessionStorage.setItem("searchParams",JSON.stringify({keyword:t,location:o})),window.location.href=`jobs.html?${r.toString()}`}),k.addEventListener("focus",()=>{xe()})}function Le(){Ce.forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.filter,o=e.getAttribute("aria-pressed")==="true";if(e.setAttribute("aria-pressed",!o),o?w=w.filter(r=>r!==t):w.push(t),w.length>0){const r=new URLSearchParams;r.append("employment_type",w.join(",")),sessionStorage.setItem("searchParams",JSON.stringify({employmentType:w.join(",")})),window.location.href=`jobs.html?${r.toString()}`}})})}function Se(){const e=be(async t=>{if(t.length<2){g.classList.remove("active");return}try{const{jobs:o}=await f({keyword:t}),r=new Set;o.slice(0,5).forEach(n=>{n.title.toLowerCase().includes(t.toLowerCase())&&r.add(n.title),n.company.toLowerCase().includes(t.toLowerCase())&&r.add(n.company)}),Te(Array.from(r))}catch(o){console.error("Error fetching suggestions:",o)}},300);k.addEventListener("input",t=>{e(t.target.value)}),document.addEventListener("click",t=>{!g.contains(t.target)&&t.target!==k&&g.classList.remove("active")})}function Te(e){if(e.length===0){g.classList.remove("active");return}g.innerHTML=e.map(t=>`
        <div class="suggestion-item" data-suggestion="${x(t)}">
            <svg class="suggestion-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="7" cy="7" r="6" stroke="currentColor" stroke-width="1.5"/>
                <path d="M11 11L14 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <span class="suggestion-text">${x(t)}</span>
        </div>
    `).join(""),g.querySelectorAll(".suggestion-item").forEach(t=>{t.addEventListener("click",()=>{const o=t.dataset.suggestion;k.value=o,g.classList.remove("active"),_.dispatchEvent(new Event("submit"))})}),g.classList.add("active")}function xe(){const e=z();if(e.length===0)return;const t=e.slice(0,5).map(o=>{const r=[o.keyword,o.location].filter(Boolean).join(" in ");return`
            <div class="suggestion-item" data-suggestion="${x(o.keyword)}">
                <svg class="suggestion-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1Z" stroke="currentColor" stroke-width="1.5"/>
                    <path d="M8 5V8L10 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span class="suggestion-text">${x(r)}</span>
            </div>
        `}).join("");g.innerHTML=t,g.classList.add("active"),g.querySelectorAll(".suggestion-item").forEach(o=>{o.addEventListener("click",()=>{const r=o.dataset.suggestion;k.value=r,g.classList.remove("active"),_.dispatchEvent(new Event("submit"))})})}async function $e(){ue(),G(v,3);try{const{jobs:e}=await f();T(v),v.innerHTML="",e.slice(0,3).forEach(o=>{const r=W(o,!0);v.appendChild(r)})}catch(e){console.error("Error loading featured jobs:",e),T(v),v.innerHTML='<p style="color: var(--text-tertiary); text-align: center; grid-column: 1/-1;">Error loading jobs. Please try again later.</p>'}finally{me()}}async function Ae(){G(y,3);try{const{jobs:e}=await f();T(y),y.innerHTML="",e.slice(3,6).forEach(o=>{const r=W(o,!0);y.appendChild(r)})}catch(e){console.error("Error loading recent jobs:",e),T(y),y.innerHTML='<p style="color: var(--text-tertiary); text-align: center; grid-column: 1/-1;">Error loading jobs. Please try again later.</p>'}}function x(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",N):N();
//# sourceMappingURL=index-CogNfE08.js.map
