# Dharmadi Balaji Portfolio - Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Extract the ZIP file**
   ```bash
   unzip portfolio-balaji-project.zip
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open browser**
   - Navigate to `http://localhost:3000`

## 📝 Customization Guide

### Update Your Information

Edit `/src/data/mock.js`:

```javascript
export const personalInfo = {
  name: "Your Name",
  role: "Your Role",
  tagline: "Your tagline",
  location: "Your Location",
  email: "your.email@example.com",
  phone: "+91 your-phone",
  github: "https://github.com/your-username",
  linkedin: "https://linkedin.com/in/your-profile"
};
```

### Update Projects

In `/src/data/mock.js`, modify the `projects` array:
- Add/remove projects
- Update titles, descriptions, tech stacks
- Change project images
- Update GitHub links

### Update Skills

In `/src/data/mock.js`, modify the `skills` object:
- Add/remove skills in each category
- Categories: languages, frontend, backend, tools

### Change Colors

The portfolio uses emerald green accents. To change:

1. In Tailwind classes, replace `emerald-*` with your color:
   - `emerald-400` → `blue-400` (or any Tailwind color)
   - `emerald-500` → `blue-500`
   - `emerald-600` → `blue-600`

2. Search and replace across all component files in `/src/components/`

## 🎨 Design Features

- **Dark Theme** - Modern slate background
- **Glassmorphism** - Backdrop blur effects on cards
- **Framer Motion** - Smooth scroll animations
- **Responsive** - Mobile-first design
- **Shadcn UI** - Modern component library
- **Tailwind CSS** - Utility-first styling

## 📦 Tech Stack

- **React 19** - Frontend framework
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Shadcn UI** - Component library

## 🔧 Build for Production

```bash
npm run build
# or
yarn build
```

This creates an optimized production build in the `build/` folder.

## 🚢 Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

### Deploy to GitHub Pages
1. Update `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/portfolio"
   ```
2. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```
3. Add scripts to `package.json`:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```
4. Deploy:
   ```bash
   npm run deploy
   ```

## 📂 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Navigation bar
│   │   ├── Hero.jsx         # Landing section
│   │   ├── About.jsx        # About section
│   │   ├── Skills.jsx       # Skills showcase
│   │   ├── Projects.jsx     # Project cards
│   │   ├── Highlights.jsx   # Key highlights
│   │   ├── Contact.jsx      # Contact form
│   │   ├── Footer.jsx       # Footer
│   │   └── ui/              # Shadcn components
│   ├── data/
│   │   └── mock.js          # YOUR DATA HERE
│   ├── hooks/
│   │   └── use-toast.js     # Toast notifications
│   ├── App.js               # Main app
│   ├── App.css              # App styles
│   └── index.css            # Global styles
├── public/
│   └── index.html
├── package.json
├── tailwind.config.js
└── craco.config.js
```

## 🎯 Key Files to Edit

1. **`src/data/mock.js`** - All your portfolio data
2. **`src/components/*.jsx`** - Component customization
3. **`tailwind.config.js`** - Color scheme and theme
4. **`public/index.html`** - HTML meta tags, title, favicon

## 💡 Tips

- **Images**: Replace project images in `mock.js` with your own
- **Fonts**: Import custom fonts in `index.css`
- **SEO**: Update meta tags in `public/index.html`
- **Analytics**: Add Google Analytics in `public/index.html`
- **Favicon**: Replace `public/favicon.ico`

## 🐛 Troubleshooting

### Port already in use
```bash
PORT=3001 npm start
```

### Dependencies issues
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build errors
```bash
npm cache clean --force
npm install
```

## 📞 Support

For issues or questions:
- Check the React documentation: https://react.dev
- Tailwind CSS docs: https://tailwindcss.com
- Framer Motion docs: https://www.framer.com/motion

## 📄 License

This portfolio template is free to use and customize for your personal portfolio.

---

**Built with ❤️ using React + Tailwind CSS + Framer Motion**

**Live Demo**: https://balaji-dev-port.preview.emergentagent.com
