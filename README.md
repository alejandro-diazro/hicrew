# HiCrew - Virtual Airline Management System (Frontend)

HiCrew is an open-source virtual airline management system designed for flight simulator communities. This repository contains the frontend application built with React, providing a complete web interface for managing pilots, fleets, routes, flights, and administrative operations.

## Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Building for Production](#building-for-production)
- [Project Structure](#project-structure)
- [Customization](#customization)
- [Contributing](#contributing)
- [License](#license)
- [Support](#support)
- [Related Projects](#related-projects)

## About the Project

HiCrew is designed to be a comprehensive solution for virtual airlines, offering:

- Modern, responsive user interface
- Multi-language support (Spanish, English, French, Portuguese, Italian, Catalan, Basque, Galician)
- Integration with flight tracking systems (HiACARS compatible)
- Complete administrative tools
- Role-based permission system
- Real-time flight tracking and statistics
- Easy customization through configuration files

This is the **frontend** component. For the complete system, you also need the [HiCrew Backend](https://github.com/alejandro-diazro/HiCrewBackend).

## Features

**User Management**
- Pilot registration and authentication
- User profiles with IVAO/VATSIM integration
- Role and permission management
- Career progression tracking

**Flight Operations**
- Flight planning and route management
- Real-time flight tracking
- Flight reports and statistics
- ACARS integration support
- Tour and event management

**Fleet Management**
- Aircraft database
- Fleet assignment and tracking
- Livery management

**Administration**
- Complete admin panel
- User and permission management
- System configuration
- Statistics and reports
- NOTAM management

**Customization**
- Configurable airline branding
- Theme customization (light/dark modes)
- Multi-language support
- Customizable color schemes

## Prerequisites

Before installing HiCrew, ensure you have the following installed:

- **Node.js** (version 16.x or higher)
- **npm** (version 8.x or higher) or **yarn** (version 1.22.x or higher)
- **Git** for version control
- **HiCrew Backend** running (see [backend repository](https://github.com/alejandro-diazro/HiCrewBackend))

## Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/alejandro-diazro/HiCrew.git
cd HiCrew
```

### Step 2: Install Dependencies

Using npm:
```bash
npm install
```

Using yarn:
```bash
yarn install
```

### Step 3: Configure Your Airline

Edit the configuration file `src/config/airline.config.json`:

```json
{
  "airline": {
    "name": "Your Virtual Airline",
    "nameShort": "YVA",
    "icaoCode": "YVA",
    "minimumAge": 16
  },
  "contact": {
    "email": "info@your-va.com",
    "website": "https://your-va.com"
  },
  "urls": {
    "api": "http://localhost:8000"
  }
}
```

See [Configuration](#configuration) section for detailed options.

### Step 4: Add Your Branding

Replace the default images in `public/resources/`:
- `logo.png` - Your airline logo
- `background-banner.png` - Homepage banner background
- `ad-banner.png` - Advertisement/promotional banner
- `favicon.ico` - Browser favicon
- `view-1.png` to `view-4.png` - Partner/feature showcase images

### Step 5: Start Development Server

```bash
npm start
```

The application will start on [http://localhost:3000](http://localhost:3000)

## Configuration

### Main Configuration File

The primary configuration file is located at `src/config/airline.config.json`. This JSON file controls all aspects of your virtual airline setup.

#### Airline Information

```json
{
  "airline": {
    "name": "Full Airline Name",
    "nameShort": "Short Name",
    "icaoCode": "ABC",
    "slogan": {
      "EN": "Your slogan in English",
      "ES": "Tu eslogan en español"
    },
    "description": {
      "EN": "Your description in English",
      "ES": "Tu descripción en español"
    },
    "minimumAge": 16
  }
}
```

#### Branding and Colors

HiCrew supports complete theme customization for both light and dark modes:

```json
{
  "branding": {
    "colors": {
      "light": {
        "backgroundPrimary": "#F2F2F0",
        "textPrimary": "#1C2526",
        "backgroundSecondary": "#E5E5E3",
        "accentPrimary": "#1A2BC3",
        "accentSecondary": "#A5D7FC"
      },
      "dark": {
        "backgroundPrimary": "#1C2526",
        "textPrimary": "#E8ECEF",
        "backgroundSecondary": "#2F3839",
        "accentPrimary": "#2f40da",
        "accentSecondary": "#8CC0F0"
      }
    }
  }
}
```

Available color variables:
- `backgroundPrimary` - Main page background
- `textPrimary` - Main text color
- `backgroundSecondary` - Secondary background (cards, sections)
- `backgroundThird` - Tertiary background elements
- `textSecondary` - Secondary text and icons
- `accentPrimary` - Primary accent (buttons, links)
- `accentSecondary` - Secondary accent (hover states)
- `textThird` - Text on dark backgrounds
- `warningText`, `warningBg` - Warning messages
- `errorText`, `errorBg` - Error messages
- `infoText`, `infoBg` - Information messages
- `successText`, `successBg` - Success messages

#### API Configuration

```json
{
  "urls": {
    "api": "http://localhost:8000"
  }
}
```

Point this to your HiCrew Backend URL. In production, this should be your server's domain.

#### Contact Information

```json
{
  "contact": {
    "email": "info@your-va.com",
    "website": "https://your-va.com",
    "supportEmail": "support@your-va.com",
    "dpoEmail": "dpo@your-va.com"
  }
}
```

#### SEO Configuration

```json
{
  "seo": {
    "title": {
      "EN": "Your Airline - Virtual Airline System",
      "ES": "Tu Aerolínea - Sistema de Aerolínea Virtual"
    },
    "description": {
      "EN": "Your airline description",
      "ES": "Descripción de tu aerolínea"
    },
    "keywords": {
      "EN": "virtual airline, flight simulation, your keywords",
      "ES": "aerolínea virtual, simulación de vuelo, tus palabras clave"
    }
  }
}
```

## Building for Production

### Development Build

For development with hot-reload:
```bash
npm start
```

### Production Build

To create an optimized production build:

```bash
npm run build
```

This creates a `build` directory with optimized production files. The build is minified and includes hashed filenames for cache busting.

### Testing the Production Build

You can test the production build locally:

```bash
npm install -g serve
serve -s build -p 3000
```

### Deployment

The `build` folder is ready to be deployed. You can deploy it to:

**Static Hosting:**
- GitHub Pages
- Netlify
- Vercel
- AWS S3 + CloudFront
- Firebase Hosting

**Traditional Hosting:**
- Copy the `build` folder contents to your web server's public directory
- Configure your web server to serve `index.html` for all routes (for React Router)

Example Nginx configuration:
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## Project Structure

```
HiCrew/
├── public/                      # Static files
│   ├── index.html              # HTML template
│   ├── favicon.ico             # Favicon
│   └── resources/              # Customizable resources
│       ├── logo.png            # Your airline logo
│       ├── background-banner.png
│       └── view-*.png          # Feature images
│
├── src/
│   ├── components/             # Reusable React components
│   │   ├── navbar/            # Navigation bar
│   │   ├── footer/            # Footer
│   │   ├── auth-context/      # Authentication context
│   │   ├── translations/      # i18n system
│   │   └── ...
│   │
│   ├── pages/                  # Page components
│   │   ├── home/              # Homepage
│   │   ├── central/           # Pilot central
│   │   ├── profile/           # User profile
│   │   ├── admin/             # Admin panel
│   │   └── ...
│   │
│   ├── api/                    # API integration
│   │   └── api.jsx            # API client
│   │
│   ├── config/                 # Configuration files
│   │   ├── airline.config.json # Main configuration
│   │   └── airlineConfig.js   # Configuration helpers
│   │
│   ├── App.js                  # Main application component
│   ├── App.css                 # Global styles
│   └── index.js                # Application entry point
│
├── package.json                 # Dependencies and scripts
├── README.md                    # This file
└── LICENSE                      # MIT License
```

## Customization

### Changing Translations

Translation files are located in `src/components/translations/`. Each language has its own JSON file (e.g., `en.json`, `es.json`).

You can override specific translations in `airline.config.json`:

```json
{
  "airline": {
    "slogan": {
      "EN": "Custom English slogan",
      "ES": "Eslogan personalizado en español"
    }
  }
}
```

### Adding New Languages

1. Create a new JSON file in `src/components/translations/` (e.g., `de.json`)
2. Add the language to `i18n.jsx`
3. Add translations to `airline.config.json` if needed

### Customizing Styles

Global styles are in `src/App.css`. Component-specific styles use SCSS modules located alongside components.

Colors are controlled through CSS variables loaded from `airline.config.json`. Modify colors in the configuration file rather than CSS files.

## Contributing

HiCrew is an open-source project and contributions are welcome! Whether you're fixing bugs, adding features, improving documentation, or translating, your help is appreciated.

### How to Contribute

1. **Fork the Repository**
   
   Click the "Fork" button at the top of this repository.

2. **Clone Your Fork**
   ```bash
   git clone https://github.com/your-username/HiCrew.git
   cd HiCrew
   ```

3. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **Make Your Changes**
   
   - Write clean, readable code
   - Follow existing code style and conventions
   - Add comments for complex logic
   - Test your changes thoroughly

5. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "Add feature: description of your changes"
   ```

6. **Push to Your Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Open a Pull Request**
   
   Go to the original repository and click "New Pull Request". Provide a clear description of your changes.

### Contribution Guidelines

**Code Style**
- Use consistent indentation (2 spaces)
- Follow React best practices and hooks guidelines
- Use meaningful variable and function names
- Keep functions small and focused

**Commit Messages**
- Use clear, descriptive commit messages
- Start with a verb (Add, Fix, Update, Remove)
- Reference issue numbers when applicable

**Pull Requests**
- Provide a clear description of the changes
- Explain why the changes are needed
- Include screenshots for UI changes
- Link to related issues
- Ensure all tests pass

**Testing**
- Test your changes in both light and dark modes
- Test on different screen sizes (responsive design)
- Test with different language settings
- Verify no console errors or warnings

**Documentation**
- Update README.md if adding new features
- Add comments for complex code
- Update configuration examples if needed
- Translate documentation additions when possible

### Review Process

1. **Initial Review** - A maintainer will review your pull request
2. **Feedback** - You may receive feedback or change requests
3. **Approval** - Once approved, your changes will be merged
4. **Release** - Your contribution will be included in the next release

### Code of Conduct

- Be respectful and constructive
- Welcome newcomers and help them learn
- Focus on the code, not the person
- Accept constructive criticism gracefully

### Reporting Issues

Found a bug or have a suggestion?

1. Check if the issue already exists
2. Create a new issue with:
   - Clear title and description
   - Steps to reproduce (for bugs)
   - Expected vs actual behavior
   - Screenshots if applicable
   - Your environment (OS, browser, Node version)

### Translation Contributions

Help translate HiCrew to more languages:

1. Copy an existing language file (e.g., `src/components/translations/en.json`)
2. Translate all strings to your language
3. Submit a pull request with your translation

## License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for full details.

### What This Means

**You are free to:**
- Use the software commercially
- Modify the source code
- Distribute the software
- Use the software privately

**Under these conditions:**
- Include the original copyright notice and license
- The software is provided "as is" without warranty

### Third-Party Licenses

This project uses open-source libraries and components. See `package.json` for a list of dependencies and their respective licenses.

## Support

### Getting Help

**Documentation**
- Check this README for setup and configuration
- See [Theme Customization Guide](docs/THEME_CUSTOMIZATION.md) for styling
- Review [Backend Documentation](https://github.com/alejandro-diazro/HiCrewBackend)

**Community**
- Search [existing issues](https://github.com/alejandro-diazro/HiCrew/issues)
- Ask questions by creating a new issue
- Tag issues appropriately (bug, question, enhancement)

**Troubleshooting Common Issues**

**Build Errors**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**API Connection Issues**
- Verify backend is running
- Check `urls.api` in `airline.config.json`
- Verify CORS settings in backend
- Check browser console for errors

**Translation Not Working**
- Verify language code matches in translation files
- Check browser console for i18n errors
- Ensure all translation keys exist

## Related Projects

**Backend**
- [HiCrewBackend](https://github.com/alejandro-diazro/HiCrewBackend) - Node.js backend API with Express and Prisma

**Flight Tracking**
- HiACARS - ACARS client for automatic flight tracking (compatible with HiCrew)

## Acknowledgments

HiCrew is developed and maintained by [Alejandro Díaz](https://github.com/alejandro-diazro).

Special thanks to all contributors who help improve HiCrew.

---

**Questions?** Open an issue or check the documentation.

**Want to contribute?** Read the [Contributing](#contributing) section and submit a pull request.

**Need the backend?** Visit [HiCrewBackend](https://github.com/alejandro-diazro/HiCrewBackend)
