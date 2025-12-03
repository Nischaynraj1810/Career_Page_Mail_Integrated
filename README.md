# Untitled Needleworks Careers Website

A professional careers page website for Untitled Needleworks built with HTML, CSS, JavaScript, Node.js, and MongoDB.

## Features

- Hero section with banner image
- Job listings with detailed descriptions
- Interactive job detail modals
- Comprehensive application form
- MongoDB database integration for storing applications
- Responsive design for all devices
- Smooth scrolling and animations

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Additional:** CORS, Body-parser, Dotenv

## Installation

1. Install dependencies:
```bash
npm install
```

2. Make sure MongoDB is installed and running on your system.

3. Configure environment variables in `.env` file (already set up).

## Running the Application

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The application will be available at `http://localhost:3000`

## Project Structure

```
.
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # Client-side JavaScript
├── server.js           # Node.js/Express server
├── package.json        # Dependencies
├── .env               # Environment variables
└── public/            # Static assets
    ├── background.jpg
    ├── Careers Banner.png
    └── image.png
```

## API Endpoints

- `GET /` - Serves the main careers page
- `POST /api/applications` - Submit a new job application
- `GET /api/applications` - Get all applications (admin)
- `GET /api/applications/:id` - Get specific application by ID

## Features Included

1. **Navigation Bar**
   - Brand logo with SVG icon
   - Careers and Apply Now links

2. **Hero Section**
   - Full-width banner with "Join Our Journey" message
   - Professional imagery showcasing the company culture

3. **Job Listings**
   - Marketing & Growth Intern
   - Software Development Intern (Frontend)
   - Business Operations Intern
   - Each with detailed descriptions

4. **Application Form**
   - Personal information section
   - Education and experience
   - Role selection
   - Availability and preferences
   - File upload for resume
   - Terms and conditions

5. **Database Integration**
   - All applications stored in MongoDB
   - Easy retrieval and management of applications

## MongoDB Schema

Applications are stored with the following fields:
- fullName, email, phone
- education, resume, certifications
- role, story, availability
- howHeard, referred, referrer
- workAuth, timezone, compensation
- additional notes
- submittedAt (timestamp)

## Notes

- The background image from `public/background.jpg` is used as the page background
- The `Careers Banner.png` is used in the hero section
- All form submissions are validated and stored in MongoDB
- The website is fully responsive and works on all screen sizes
