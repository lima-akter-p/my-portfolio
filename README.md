# Lima Akter - Portfolio Website

A modern, responsive portfolio website built with React and Tailwind CSS featuring a dark theme design.

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. **Add Profile Image:**
   - Save your profile image as `lima-profile.jpg` in the `public` folder
   - The image should be square (1:1 aspect ratio) for best results
   - Recommended size: 400x400px or higher

4. Start the development server:
```bash
npm start
```

5. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js      # Navigation component
│   ├── Hero.js        # Hero section with profile image
│   ├── About.js       # About section
│   ├── Skills.js      # Skills showcase
│   ├── Projects.js    # Featured projects
│   └── Contact.js     # Contact information
├── App.js             # Main app component
├── index.js           # Entry point
└── index.css          # Global styles with Tailwind

public/
├── index.html
└── lima-profile.jpg   # Your profile image (add this file)
```

## 🎨 Features

- **Dark Theme Design** - Modern, professional dark color scheme
- **Responsive Layout** - Works perfectly on all devices
- **Smooth Animations** - Engaging scroll-triggered animations
- **Interactive Elements** - Hover effects and micro-interactions
- **Modern Tech Stack** - React + Tailwind CSS
- **Performance Optimized** - Fast loading and smooth scrolling

## 🛠️ Technologies Used

- React 18
- Tailwind CSS 3
- Font Awesome Icons
- CSS Animations
- Intersection Observer API

## 📱 Sections

1. **Hero** - Introduction with profile image and call-to-action
2. **About** - Personal background and experience stats
3. **Skills** - Frontend and backend technologies with proficiency bars
4. **Projects** - Featured projects (HomeNest & ContestHub)
5. **Contact** - Contact information and social links

## 🎯 Customization

To customize the portfolio:

1. **Personal Information**: Update content in each component file
2. **Colors**: Modify the color palette in `tailwind.config.js`
3. **Projects**: Edit the projects array in `src/components/Projects.js`
4. **Skills**: Update skills in `src/components/Skills.js`
5. **Contact**: Change contact details in `src/components/Contact.js`

## 📦 Build for Production

```bash
npm run build
```

This builds the app for production to the `build` folder.

## 🌐 Deployment

The build folder can be deployed to any static hosting service like:
- Netlify
- Vercel
- GitHub Pages
- Firebase Hosting

---

**Note**: Don't forget to add your profile image (`lima-profile.jpg`) to the `public` folder for the best experience!