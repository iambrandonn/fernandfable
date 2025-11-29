# Fern and Fable Picnics - Project Documentation

## Project Overview

This is a React-based website for **Fern and Fable Picnics**, a picnic event rental service that offers themed outdoor dining experiences. The site allows customers to browse themes, view pricing, book events, and contact the business.

## Tech Stack

- **Framework**: React 19.0.0
- **Routing**: React Router DOM 7.1.5
- **Build Tool**: Create React App (react-scripts 5.0.1)
- **Date Picker**: react-datepicker 8.1.0
- **Styling**: CSS modules (individual CSS file per component)
- **Backend API**: https://api.fernandfablepicnics.com

## Project Structure

```
fernandfable/
├── public/
│   ├── images/          # All site images (theme photos, logos, hero images)
│   ├── index.html       # Main HTML with CSS variables and global styles
│   └── favicon.ico
├── src/
│   ├── App.js           # Main routing component
│   ├── App.css          # Global styles including button and heading styles
│   ├── Header.js        # Shared navigation component
│   ├── Header.css
│   ├── Footer.js        # Shared footer with social links
│   ├── Footer.css
│   ├── Home.js          # Landing page with hero image
│   ├── Home.css
│   ├── Book.js          # Booking form page
│   ├── Book.css
│   ├── Themes.js        # Theme gallery page
│   ├── Themes.css
│   ├── Pricing.js       # Pricing packages page
│   ├── Pricing.css
│   ├── Contact.js       # Contact form page
│   ├── Contact.css
│   └── index.js         # React entry point
├── package.json
└── README.md
```

## Routes

The application uses React Router with the following routes:

- `/` - Home page
- `/book` - Booking form (with optional query params: `?theme=` and `?packageType=`)
- `/themes` - Theme gallery
- `/pricing` - Pricing packages
- `/contact` - Contact form

**Note**: The `/rentals` route has been removed from the site.

## Component Architecture

### Shared Components

1. **Header** (src/Header.js:4)
   - Responsive navigation with hamburger menu
   - Accepts `activeItem` prop to highlight current page
   - Brand name: "FERN AND FABLE"
   - Navigation links: Book Now, Themes, Pricing, Contact Us

2. **Footer** (src/Footer.js:3)
   - Copyright information
   - Social media links (Facebook and Instagram)
   - Uses Font Awesome icons

### Page Components

1. **Home** (src/Home.js:5)
   - Page title: "Welcome to Fern and Fable"
   - Subtitle: "Create unforgettable outdoor dining experiences"
   - Hero section with logo and responsive hero image
   - Multiple image sizes for responsive loading (srcset)
   - "Book Now" call-to-action button

2. **Book** (src/Book.js:12)
   - Date/time picker using react-datepicker
   - Form fields: date/time, location, full name, phone number, email
   - Posts to API endpoint: https://api.fernandfablepicnics.com/book
   - Shows confirmation message after submission
   - Commented out code for theme and package type query params (future feature)

3. **Themes** (src/Themes.js:6)
   - Gallery of available themes
   - Current themes: Sunset, Blue, Pink, Neutral, Yellow
   - Each theme card has image, title, and "Book This Theme" button
   - Links pass theme query param to booking page
   - Includes custom colors note encouraging users to contact for personalized themes

4. **Pricing** (src/Pricing.js:6)
   - Two pricing tiers: Basic ($50) and Deluxe ($75)
   - Basic includes: Table, Silverware, Plates, Decor, Pillow, Games
   - Deluxe includes: Table, Silverware, Decor, Pillows, Games, Bubble Tent, Bottle of Martinellis, Heater/Fan
   - Links pass packageType query param to booking page

5. **Contact** (src/Contact.js:7)
   - Contact form with name, email, and message fields
   - Posts to API endpoint: https://api.fernandfablepicnics.com/contact
   - Shows thank you message after submission

## Styling Architecture

### Global Styles (public/index.html:6-85)

CSS variables defined in `:root`:
- **Colors**:
  - Primary: #c2aca3
  - Secondary: #6c757d
  - Background: #99b3c6
  - Header/Footer: #cb5c4c
  - Text: white
- **Spacing**: xs (0.4rem) to xl (3.2rem)
- **Breakpoints**: mobile (320px), tablet (768px), desktop (1024px), large-desktop (1440px)

### Design System

- Base font size: 62.5% (makes 1rem = 10px)
- Body font size: 1.6rem
- Line height: 1.5
- Font families: Cormorant SC, Montserrat, Oranienbaum, Poiret One (via Google Fonts)
- Icons: Font Awesome 6.5.1
- **Text shadows**: Subtle shadows for improved readability
  - Body text: `0px 1px 2px rgba(0, 0, 0, 0.5)`
  - Headings: `1px 1px 3px rgba(0, 0, 0, 0.6)`
- **Typography hierarchy**:
  - h1: 3.2rem, weight 600
  - h2: 2.4rem, weight 500
- **Button styles** (src/App.css:78-105):
  - Consistent styling across all buttons (`.button`, `button[type='submit']`, `input[type='button']`)
  - Background: var(--header-footer-background)
  - Hover effect: opacity 0.9
  - Disabled state: opacity 0.5

## Code Style

- **JavaScript**: StandardJS format (as per user instructions)
- **Component Style**: Functional components with hooks
- **Exports**: Named exports for page components
- **State Management**: Local useState hooks (no global state management)
- **Event Handlers**: Inline arrow functions for simple handlers, named functions for complex logic

## API Integration

Two API endpoints:
1. **POST /book** - Submits booking requests
   - Body: `{ fullName, phoneNumber, email, location, dateTime }`
2. **POST /contact** - Submits contact form messages
   - Body: `{ name, email, message }`

Both endpoints are at: `https://api.fernandfablepicnics.com`

## Image Assets

Located in `public/images/`:
- **Logo**: logo.jpg
- **Hero images**: home.jpg (with responsive variants: home-sm.jpg, home-md.jpg, home-lg.jpg)
- **Theme images**: sunset.jpg, blue.jpg, pink.jpg, neutral.jpg, yellow.jpg
- **Rental images**: tablecloth.jpg, plate.jpg (with variants)

## Development Commands

- `npm start` - Run development server (http://localhost:3000)
- `npm test` - Run test suite
- `npm run build` - Build for production
- `npm run eject` - Eject from Create React App (one-way operation)

## Git Status

Current branch: main
- Modified files: package.json, package-lock.json, public/index.html, public/favicon.ico, src/App.css, src/App.js, src/index.css
- Deleted: src/logo.svg
- Untracked: All component files (Book.js, Contact.js, etc.) and public/images/

## Known Issues / TODOs

1. **Query Parameters Not Utilized** (src/Book.js:13-16)
   - Theme and packageType query params are commented out
   - Links in Themes and Pricing pages pass these params but they're not used

2. **Form Validation**
   - Basic HTML5 validation only
   - No client-side validation feedback before submission
   - No error handling for API failures

3. **Accessibility**
   - Hamburger menu has aria-label
   - Social links have aria-labels
   - Could benefit from more comprehensive ARIA attributes

4. **Responsive Images**
   - Home page uses srcset for responsive images
   - Other pages use single image sources

## Important Notes for Agents

1. **Always follow StandardJS format** when writing JavaScript code
2. **Ask clarifying questions** if requirements are unclear - don't make assumptions
3. **Challenge incorrect assumptions** - the user values honesty over agreement
4. **Maintain existing patterns**:
   - Each page component imports Header and Footer
   - Each component has its own CSS file
   - Use functional components with hooks
5. **Social Media Links**:
   - Facebook: https://www.facebook.com/profile.php?id=61573216648997
   - Instagram: https://www.instagram.com/fernandfablepicnics
6. **Color Scheme**: The site uses a warm, earthy palette suitable for outdoor/nature theme
7. **Future Features**: Query params infrastructure suggests planned features for theme/package pre-selection in booking form

## Business Context

Fern and Fable Picnics is an outdoor event service specializing in:
- Themed picnic setups (Sunset, Blue, Pink, Neutral, Yellow)
- Custom color schemes available upon request
- Two-tier pricing (Basic $50 and Deluxe $75 packages)
- Focus on aesthetic, Instagram-worthy outdoor dining experiences
