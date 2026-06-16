# Sofia Lalagui Portfolio

A modern, elegant portfolio website showcasing full-stack development projects and skills.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher) - Download from https://nodejs.org/
- Git - Download from https://git-scm.com/
- GitHub account

### Installation

1. **Navigate to the project folder:**
```bash
cd sofia-portfolio-app
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm start
```

The site will open at `http://localhost:3000`

## 🌐 Deploying to Vercel

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit - Sofia's portfolio"

# Add remote repository
git remote add origin https://github.com/yourusername/sofia-portfolio.git

# Push to GitHub
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to https://vercel.com/
2. Click "Sign Up" and choose "Continue with GitHub"
3. Authorize Vercel to access your GitHub account
4. Click "New Project"
5. Select the `sofia-portfolio` repository
6. Click "Deploy"
7. Wait for deployment to complete
8. Your portfolio will be live at: `https://sofia-portfolio.vercel.app`

## 🎨 Customization

### Update Your Information
Edit `src/App.js`:
- Change email in the Mail link
- Update GitHub/LinkedIn links
- Modify project descriptions and links
- Adjust contact information

### Change Colors
The color palette is defined in the `colors` object in `src/App.js`:
```javascript
const colors = {
  softBlush: '#FFDBDA',
  oldRose: '#DB7F8E',
  paleSlate: '#D5C5C8',
  coolSteel: '#9DA3A4',
  taupeGrey: '#604D53'
};
```

## 📁 Project Structure

```
sofia-portfolio-app/
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
├── .gitignore
└── README.md
```

## 🛠 Technologies Used

- React 18
- Lucide React (Icons)
- CSS3 (Animations)
- Responsive Design

## 📝 License

Feel free to use this portfolio as a template!

## 💬 Questions?

Need help? Contact Sofia at sofialalagui6@gmail.com
