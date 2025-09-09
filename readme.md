# AI Dashboard Application

A modern, responsive React dashboard built with Material-UI (MUI) that provides comprehensive analytics and management tools for AI operations.

## 🚀 Features

### 📊 Dashboard Overview
- **Analytics Dashboard**: Real-time metrics and performance indicators
- **Interactive Charts**: Visual data representation with MUI X Charts
- **Responsive Design**: Optimized for desktop and mobile devices
- **Dark/Light Theme**: Toggle between color schemes

### 🎯 Core Modules
- **Dashboard**: Overview with key metrics (Spend, Invocations, Tokens, Tag Coverage)
- **Agent Explorer**: AI agent management and monitoring
- **Knowledge Bases**: Centralized knowledge management system
- **Cost Simulator**: AI operation cost estimation and planning

### 🛠️ Technical Features
- **Material-UI Components**: Modern, accessible UI components
- **TypeScript**: Full type safety and better development experience
- **Responsive Grid System**: Adaptive layouts for all screen sizes
- **Custom Theme System**: Extensible theming with MUI customization
- **Data Visualization**: Charts, graphs, and data grids

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (version 18 or higher)
- **npm** (comes with Node.js) or **yarn**

You can check your versions with:
```bash
node --version
npm --version
```

## 🚀 Quick Start
1
### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd kqjhlvtg
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

The application will open in your browser at `http://localhost:5173` (or another port if 5173 is busy).

## 📜 Available Scripts

- **`npm run dev`** - Start development server with hot reload
- **`npm run build`** - Build the application for production
- **`npm run preview`** - Preview the production build locally

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AgentExplorer.tsx
│   ├── AppNavbar.tsx
│   ├── ChartUserByCountry.tsx

│   ├── CustomizedDataGrid.tsx
│   ├── CustomizedTreeView.tsx
│   ├── Header.tsx
│   ├── KnowledgeBases.tsx
│   ├── MainGrid.tsx
│   ├── PageViewsBarChart.tsx
│   ├── SessionsChart.tsx
│   ├── SideMenu.tsx
│   ├── StatCard.tsx
│   └── ... (other components)
├── Dashboard.tsx        # Main dashboard component
├── index.tsx           # Application entry point
├── theme/              # Theme configuration and customization
└── internals/          # Internal components and data
```

## 🎨 Customization

### Theme Customization
The application uses a custom theme system with MUI. You can modify:
- Color schemes in `src/theme/themePrimitives.ts`
- Component customizations in `src/theme/customizations/`
- Global theme in `src/theme/AppTheme.tsx`

### Adding New Pages
To add a new page:
1. Create a new component in `src/components/`
2. Add it to the navigation in `src/components/MenuContent.tsx`
3. Include it in the routing logic in `src/components/MainGrid.tsx`

## 🔧 Development

### Code Style
- Uses TypeScript for type safety
- Follows React functional component patterns
- Implements Material-UI best practices

### Adding Dependencies
```bash
npm install <package-name>
```

### Building for Production
```bash
npm run build
```

The built files will be in the `dist/` directory.

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Responsive Design

The dashboard is fully responsive and includes:
- Mobile-first design approach
- Adaptive navigation (sidebar on desktop, mobile menu on small screens)
- Responsive grid layouts
- Touch-friendly interactions

## 🚨 Troubleshooting

### Common Issues

**Port already in use:**
```bash
# Kill process using port 5173
lsof -ti:5173 | xargs kill -9
```

**Dependencies issues:**
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Build errors:**
```bash
# Check TypeScript errors
npx tsc --noEmit
```

## 📄 License

This project is private and proprietary.

## 🤝 Contributing

1. Follow the existing code style and patterns
2. Ensure all TypeScript types are properly defined
3. Test responsive behavior on different screen sizes
4. Update documentation for any new features

## 📞 Support

For technical support or questions about this application, please contact the development team.

---

**Happy coding! 🎉**
