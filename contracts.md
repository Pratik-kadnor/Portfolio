# Backend Integration Contracts

## Overview
Convert static portfolio from mock.js to dynamic backend-driven system with MongoDB.

## Current Mock Data Structure (mock.js)
```
- personal: { name, title, location, email, github, linkedin, photo, resumeUrl }
- about: { intro, highlights[] }
- skills: { programming[], coreCS[], frontend[], backend[], databases[], tools[] }
- projects[]: { id, title, subtitle, description, techStack[], features[], liveUrl, githubUrl }
- education[]: { id, degree, specialization, institution, duration, score, scoreType, board, coursework[] }
- certifications[]: { id, title, issuer, keySkills[] }
```

## Backend Architecture

### MongoDB Collections

1. **portfolio_data** (Single Document)
   - Stores all portfolio content (personal, about, skills, projects, education, certifications)
   - Structure mirrors mock.js exactly
   - Single document with _id for easy updates

2. **contact_messages** (Multiple Documents)
   - Stores visitor contact form submissions
   - Fields: name, email, message, timestamp, status

### API Endpoints

#### Portfolio Data APIs (GET only - read static content)
- `GET /api/portfolio` - Get complete portfolio data
- Returns entire portfolio object

#### Contact Form API (POST)
- `POST /api/contact` - Submit contact form
- Body: { name, email, message }
- Returns: { success: true, messageId }

### Backend Implementation Steps

1. **Create MongoDB Models**
   - `models/portfolio.py` - Portfolio data schema
   - `models/contact.py` - Contact message schema

2. **Seed Database**
   - `seed_portfolio.py` - Script to populate portfolio_data from mock.js data
   - Run once to initialize database

3. **Create API Routes**
   - `routes/portfolio.py` - GET /api/portfolio
   - `routes/contact.py` - POST /api/contact

4. **Update server.py**
   - Import and register new routes
   - Keep existing CORS and MongoDB connection

### Frontend Integration Changes

1. **Create API Service** 
   - `src/services/api.js` - Centralized API calls using axios
   - Functions: fetchPortfolio(), submitContactForm()

2. **Update Home.jsx**
   - Replace mock.js import with API call
   - Add useEffect to fetch portfolio data on mount
   - Add loading state while fetching
   - Keep existing UI components unchanged

3. **Add Contact Form Component**
   - New component: `src/components/ContactForm.jsx`
   - Form with name, email, message fields
   - Submit handler to POST /api/contact
   - Success/error toast notifications using shadcn toast

4. **Remove/Keep mock.js**
   - Keep mock.js as fallback for development
   - Remove import from Home.jsx after API integration

### Integration Flow

**Portfolio Data Flow:**
```
MongoDB (portfolio_data) 
  → Backend API (GET /api/portfolio)
  → Frontend API Service (fetchPortfolio())
  → Home.jsx useState (portfolioData)
  → Render components
```

**Contact Form Flow:**
```
User fills form 
  → Submit button click
  → Frontend API Service (submitContactForm())
  → Backend API (POST /api/contact)
  → Save to MongoDB (contact_messages)
  → Return success
  → Show toast notification
```

### Error Handling
- Frontend: Show error toast if API fails, fallback to mock.js (optional)
- Backend: Try-catch blocks, return proper HTTP status codes
- MongoDB: Handle connection errors gracefully

### Testing Checklist
- [ ] Backend: GET /api/portfolio returns correct data
- [ ] Backend: POST /api/contact saves to database
- [ ] Frontend: Portfolio loads from API on page load
- [ ] Frontend: Loading state shows while fetching
- [ ] Frontend: Contact form submits successfully
- [ ] Frontend: Toast notifications work for success/error
- [ ] Integration: All sections render with API data
- [ ] Integration: No console errors

## Files to Create/Modify

**Backend (Create):**
- `/app/backend/models/portfolio.py`
- `/app/backend/models/contact.py`
- `/app/backend/routes/portfolio.py`
- `/app/backend/routes/contact.py`
- `/app/backend/seed_portfolio.py`

**Backend (Modify):**
- `/app/backend/server.py` - Import and register new routes

**Frontend (Create):**
- `/app/frontend/src/services/api.js`
- `/app/frontend/src/components/ContactForm.jsx`

**Frontend (Modify):**
- `/app/frontend/src/pages/Home.jsx` - Fetch from API instead of mock.js
- `/app/frontend/src/App.js` - Add Toaster component for notifications

**Keep Unchanged:**
- `/app/frontend/src/mock.js` - Keep as reference/fallback
- All CSS files
- All UI components
