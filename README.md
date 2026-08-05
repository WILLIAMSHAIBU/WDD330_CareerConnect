# CareerConnect - Job Finder Web Application

A modern, responsive job search web application built with vanilla JavaScript, HTML5, and CSS3. CareerConnect helps students, graduates, and job seekers search for employment opportunities, browse company information, filter jobs, and save favorite jobs using Local Storage.

![CareerConnect](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)

## 🌟 Features

### Core Functionality
- **Job Search**: Search for jobs by keyword, job title, company, or location
- **Advanced Filters**: Filter jobs by employment type (Full-time, Part-time, Contract, Internship), location type (Remote, On-site, Hybrid), and experience level
- **Job Details**: View comprehensive job information including title, company, location, salary, description, and requirements
- **Company Profiles**: Browse company information, industry details, and open positions
- **Favorites System**: Save and manage favorite jobs with Local Storage persistence
- **Search History**: Track recent searches for quick access
- **Recently Viewed**: View recently accessed jobs

### User Experience
- **Dark Mode**: Toggle between light and dark themes with system preference detection
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Loading States**: Skeleton loading cards and loading spinners for smooth UX
- **Toast Notifications**: Real-time feedback for user actions
- **Empty States**: Friendly messages when no results are found
- **Keyboard Navigation**: Full keyboard accessibility support
- **Search Suggestions**: Auto-complete suggestions as you type

### Technical Features
- **API Abstraction**: Unified API layer with automatic fallback between multiple job APIs
- **ES Modules**: Modern JavaScript module architecture
- **Local Storage**: Persistent data storage for favorites, history, and preferences
- **Accessibility**: WCAG compliant with ARIA labels, semantic HTML, and focus states
- **Performance**: Debounced search, lazy loading, and optimized rendering
- **Error Handling**: Graceful API failure handling with mock data fallback

## 📁 Project Structure

```
careerconnect/
├── index.html              # Home page
├── jobs.html               # Job search page
├── favorites.html          # Saved jobs page
├── company.html            # Company details page
├── package.json            # Project dependencies and scripts
├── vite.config.js          # Vite configuration
├── README.md               # Project documentation
├── css/
│   ├── style.css           # Main stylesheet
│   └── responsive.css      # Responsive design rules
├── js/
│   ├── main.js             # Home page entry point
│   ├── api.js              # API abstraction layer
│   ├── storage.js          # Local Storage management
│   ├── ui.js               # UI components and utilities
│   ├── search.js           # Search functionality
│   ├── favorites.js        # Favorites management
│   └── company.js          # Company page logic
├── assets/                 # Static assets
└── images/                 # Image files
```

## 🚀 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd WDD330_CareerConnect-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   The application will automatically open at `http://localhost:3000`

## 📖 Usage

### Searching for Jobs

1. **Home Page Search**: Use the search bar on the home page to quickly find jobs
2. **Advanced Search**: Navigate to the "Find Jobs" page for advanced filtering options
3. **Quick Filters**: Use the filter chips (Full Time, Part Time, Remote, Contract) for quick filtering

### Managing Favorites

1. **Save Jobs**: Click the bookmark icon on any job card to save it to favorites
2. **View Favorites**: Navigate to the "Favorites" page to view all saved jobs
3. **Remove Jobs**: Click the bookmark icon again to remove a job from favorites

### Company Information

1. **View Company**: Click on a company name or logo to view detailed company information
2. **Open Positions**: Browse all open positions for a specific company
3. **Similar Companies**: Discover similar companies in the same industry

### Theme Toggle

1. **Toggle Theme**: Click the sun/moon icon in the navigation bar to switch between light and dark modes
2. **Persistence**: Theme preference is saved automatically

## 🔧 API Integration

CareerConnect uses a flexible API abstraction layer that supports multiple job data providers:

### Primary API
- **Arbeitnow API**: Free job board API with no authentication required

### Fallback APIs
- **Remotive API**: Remote job listings
- **Mock Data**: Fallback mock data when external APIs are unavailable

### API Features
- **Automatic Fallback**: Seamless switching between API providers
- **Data Normalization**: Unified data format from different providers
- **Error Handling**: Graceful degradation with mock data
- **Rate Limiting**: Built-in retry logic with exponential backoff

## 🎨 Design System

### Colors
- **Primary**: `#0F62FE` (IBM Blue)
- **Success**: `#42BE65` (Green)
- **Accent**: `#FF832B` (Orange)
- **Background**: `#FFFFFF` (Light), `#161616` (Dark)
- **Text**: `#262626` (Light), `#FFFFFF` (Dark)

### Typography
- **Headings**: Poppins (Google Fonts)
- **Body**: Open Sans (Google Fonts)

### Components
- **Cards**: Rounded corners (8px-16px), soft shadows, hover effects
- **Buttons**: Modern styling with hover states and transitions
- **Forms**: Clean input fields with focus states
- **Navigation**: Sticky header with responsive layout

## 🌐 Responsive Breakpoints

- **Desktop**: 1200px and up
- **Laptop**: 992px - 1199px
- **Tablet**: 768px - 991px
- **Mobile**: 576px - 767px
- **Small Mobile**: 575px and below

## ♿ Accessibility

CareerConnect is built with accessibility in mind:

- **Semantic HTML**: Proper use of HTML5 semantic elements
- **ARIA Labels**: Comprehensive ARIA attributes for screen readers
- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **Focus States**: Visible focus indicators for keyboard users
- **Color Contrast**: WCAG AA compliant color ratios
- **Alt Text**: Descriptive alt text for all images
- **Heading Hierarchy**: Logical heading structure for screen readers

## 🔒 Security

- **XSS Prevention**: HTML escaping for user-generated content
- **Safe Storage**: No sensitive data stored in Local Storage
- **External Links**: `rel="noopener noreferrer"` for external links
- **Content Security**: No dangerous HTML injection points

## 📦 Build & Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Deployment Options

#### Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy!

#### Vercel
1. Import your project to Vercel
2. Vercel will automatically detect Vite configuration
3. Deploy!

#### Other Platforms
The `dist/` directory can be deployed to any static hosting service:
- GitHub Pages
- AWS S3
- Firebase Hosting
- Cloudflare Pages

## 🧪 Testing

The application includes error handling and fallback mechanisms:
- API failure detection
- Mock data fallback
- Local Storage availability checks
- Feature detection for modern APIs

## 🔄 Future Improvements

- [ ] User authentication and accounts
- [ ] Job application tracking
- [ ] Email alerts for new jobs
- [ ] Advanced search with boolean operators
- [ ] Salary range filters
- [ ] Company reviews and ratings
- [ ] Resume upload and parsing
- [ ] Profile customization
- [ ] Social sharing integration
- [ ] Multi-language support
- [ ] Offline mode with Service Workers
- [ ] PWA capabilities

## 📝 Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Author

Built as a WDD 330 Final Project

## 🙏 Acknowledgments

- Job data provided by [Arbeitnow API](https://www.arbeitnow.com/)
- Additional data from [Remotive API](https://remotive.com/)
- Icons and design inspiration from LinkedIn Jobs, Indeed, and Google Jobs
- Fonts provided by Google Fonts

## 📞 Support

For support, please open an issue in the GitHub repository or contact the development team.

## 🗺️ Roadmap

### Phase 1 (Current)
- ✅ Basic job search functionality
- ✅ Favorites system
- ✅ Company profiles
- ✅ Responsive design
- ✅ Dark mode

### Phase 2 (Planned)
- User accounts
- Job application tracking
- Email notifications
- Advanced filters

### Phase 3 (Future)
- Resume builder
- Interview preparation
- Career advice section
- Community features

---

**Built with ❤️ for job seekers everywhere**
