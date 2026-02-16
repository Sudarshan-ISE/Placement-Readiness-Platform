# Placement Readiness Platform

A modern React application to help students prepare for placements with practice problems, mock interviews, and progress tracking.

## Features

✓ **Landing Page** - Hero section with call-to-action  
✓ **Practice Problems** - Solve coding challenges  
✓ **Mock Interviews** - Experience realistic interview scenarios  
✓ **Track Progress** - Monitor your growth  
✓ **Responsive Design** - Works on all devices  
✓ **Modern UI** - Built with Tailwind CSS  

## Tech Stack

- **React 18** - UI framework
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Vite** - Build tool

## Project Structure

```
src/
├── components/
│   └── AppLayout.jsx       # Main app shell with sidebar
├── pages/
│   ├── Landing.jsx         # Landing page
│   ├── Dashboard.jsx       # Dashboard page
│   ├── Practice.jsx        # Practice problems page
│   ├── Assessments.jsx     # Assessments page
│   ├── Resources.jsx       # Resources page
│   └── Profile.jsx         # User profile page
├── App.jsx                 # Router configuration
├── main.jsx                # React entry point
└── index.css               # Tailwind imports
```

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation

1. **Navigate to project directory**
   ```bash
   cd "c:\Users\sudar\Desktop\placment project"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## Usage

- **Landing Page**: Start at `/` - Click "Get Started" to access the dashboard
- **Dashboard**: View your learning overview
- **Practice**: Solve coding problems
- **Assessments**: Take mock interviews and tests
- **Resources**: Access learning materials
- **Profile**: Manage your profile and achievements

## Color Scheme

- **Primary Color**: `hsl(245, 58%, 51%)` - Indigo/Purple
- **Tailwind Primary**: Extended from default indigo palette
- **Backgrounds**: White and gray accents

## Build for Production

```bash
npm run build
```

Output files will be in the `dist/` directory.

## Configuration Files

- **vite.config.js** - Vite configuration
- **tailwind.config.js** - Tailwind CSS configuration
- **postcss.config.js** - PostCSS configuration
- **package.json** - Project dependencies and scripts

## License

MIT

## Author

Created for Placement Readiness Platform

---

Happy Learning! 🚀
