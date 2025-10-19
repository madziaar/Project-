# Deployment & Distribution Guide: YOMIH-like Fighting Game

**Author**: Manus AI  
**Date**: October 19, 2025  
**Version**: 1.0

## Overview

This guide provides instructions for deploying and distributing the YOMIH-like turn-based fighting game prototype. It covers local deployment, web hosting options, and distribution methods.

## Local Deployment

### Running the Development Server

To run the game locally for development or testing:

```bash
cd yomih-fighting-game
pnpm install
pnpm dev
```

The game will be available at `http://localhost:3000`.

### Building for Production

To create an optimized production build:

```bash
cd yomih-fighting-game
pnpm build
```

This generates a `dist/` directory containing the compiled and minified assets.

## Web Hosting Options

### Option 1: Vercel (Recommended for React Projects)

Vercel is optimized for React applications and offers seamless deployment.

**Steps**:

1. Push your project to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/yomih-fighting-game.git
   git push -u origin main
   ```

2. Go to [Vercel.com](https://vercel.com) and sign up with your GitHub account.

3. Click "New Project" and select your repository.

4. Vercel will automatically detect the project as a React app and configure the build settings.

5. Click "Deploy" and your game will be live in minutes.

6. Your game will be available at a URL like `https://yomih-fighting-game.vercel.app`.

### Option 2: Netlify

Netlify is another excellent option for static and React applications.

**Steps**:

1. Push your project to GitHub (same as above).

2. Go to [Netlify.com](https://netlify.com) and sign up with your GitHub account.

3. Click "New site from Git" and select your repository.

4. Configure build settings:
   - Build command: `pnpm build`
   - Publish directory: `dist`

5. Click "Deploy site" and your game will be live.

6. Your game will be available at a URL like `https://yomih-fighting-game.netlify.app`.

### Option 3: GitHub Pages

GitHub Pages is a free hosting option for static sites.

**Steps**:

1. Update `vite.config.ts` to set the base path:
   ```typescript
   export default defineConfig({
     base: '/yomih-fighting-game/',
     // ... rest of config
   });
   ```

2. Build the project:
   ```bash
   pnpm build
   ```

3. Create a GitHub Actions workflow to deploy automatically:
   - Create `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [main]

   jobs:
     deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v2
         - uses: actions/setup-node@v2
           with:
             node-version: '22'
         - run: npm install -g pnpm
         - run: pnpm install
         - run: pnpm build
         - uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

4. Push to GitHub, and the workflow will automatically deploy your site.

5. Your game will be available at `https://yourusername.github.io/yomih-fighting-game`.

### Option 4: Traditional Web Server (Apache, Nginx)

For self-hosted solutions:

1. Build the project:
   ```bash
   pnpm build
   ```

2. Upload the `dist/` directory to your web server.

3. Configure your web server to serve `index.html` for all routes (important for client-side routing):

   **Nginx**:
   ```nginx
   location / {
     try_files $uri $uri/ /index.html;
   }
   ```

   **Apache** (in `.htaccess`):
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

## Environment Configuration

### Development Environment

For development, the game uses the default configuration in `client/src/const.ts`:

```typescript
export const APP_TITLE = "YOMIH-like Turn-Based Fighting Game";
export const APP_LOGO = "/logo.svg"; // Update if you add a logo
```

### Production Environment

For production, ensure the following:

1. **API Endpoints** (if backend is added): Update API URLs in environment variables.
2. **Analytics** (if added): Configure analytics tracking.
3. **Error Tracking** (if added): Set up error logging service.

## Performance Optimization

### Build Optimization

The production build automatically includes:

- Code minification
- Tree shaking (removing unused code)
- Asset optimization
- CSS minification

### Runtime Optimization

To further optimize the game:

1. **Lazy Loading**: Implement lazy loading for components if the project grows.
2. **Code Splitting**: Use dynamic imports for large features.
3. **Image Optimization**: Optimize any images used (currently using SVG stick figures).
4. **Caching**: Configure cache headers on your hosting platform.

## Security Considerations

### HTTPS

Always deploy over HTTPS to ensure secure communication:

- Vercel and Netlify provide free HTTPS by default.
- GitHub Pages provides free HTTPS.
- For self-hosted solutions, use Let's Encrypt for free SSL certificates.

### Content Security Policy (CSP)

Consider adding a Content Security Policy header to prevent XSS attacks:

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';
```

### Input Validation

Currently, the game doesn't accept user input that could be exploited. However, when adding features like user accounts or multiplayer, always validate and sanitize inputs.

## Monitoring & Analytics

### Error Tracking

Consider integrating an error tracking service like Sentry:

1. Sign up at [Sentry.io](https://sentry.io).
2. Create a new project for your game.
3. Install the Sentry SDK:
   ```bash
   pnpm add @sentry/react @sentry/tracing
   ```
4. Initialize Sentry in your app:
   ```typescript
   import * as Sentry from "@sentry/react";

   Sentry.init({
     dsn: "YOUR_SENTRY_DSN",
     environment: "production",
   });
   ```

### Analytics

To track user engagement, consider integrating Google Analytics or Plausible:

1. **Google Analytics**:
   ```bash
   pnpm add react-ga4
   ```

2. **Plausible** (privacy-friendly):
   ```html
   <script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
   ```

## Continuous Integration & Deployment (CI/CD)

### Automated Testing

Set up automated testing before deployment:

1. Create a test suite (using Vitest or Jest).
2. Configure GitHub Actions to run tests on every push:
   ```yaml
   name: Tests
   on: [push, pull_request]
   jobs:
     test:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v2
         - uses: actions/setup-node@v2
           with:
             node-version: '22'
         - run: npm install -g pnpm
         - run: pnpm install
         - run: pnpm test
   ```

### Automated Deployment

Most hosting platforms (Vercel, Netlify) automatically deploy when you push to your main branch.

## Distribution Methods

### 1. Web URL

Share the deployed URL directly:
- Example: `https://yomih-fighting-game.vercel.app`

### 2. GitHub Repository

Share your GitHub repository for others to clone and run locally:
```bash
git clone https://github.com/yourusername/yomih-fighting-game.git
cd yomih-fighting-game
pnpm install
pnpm dev
```

### 3. Itch.io

Distribute your game on [Itch.io](https://itch.io):

1. Create an Itch.io account.
2. Create a new game project.
3. Upload the `dist/` folder as a web game.
4. Set the game as "HTML" and upload the files.
5. Share the Itch.io link.

### 4. Game Jams

Submit your game to game jams like:
- Ludum Dare
- Global Game Jam
- Game Jams on Itch.io

## Versioning & Updates

### Semantic Versioning

Use semantic versioning for releases:

- **MAJOR** (1.0.0): Breaking changes
- **MINOR** (1.1.0): New features (backward compatible)
- **PATCH** (1.0.1): Bug fixes

### Release Process

1. Update version in `package.json`.
2. Create a git tag:
   ```bash
   git tag v1.0.0
   git push origin v1.0.0
   ```
3. Create a GitHub Release with changelog.
4. Deploy to hosting platform.

## Troubleshooting Deployment

### Common Issues

**Issue**: Build fails with "Module not found"  
**Solution**: Ensure all dependencies are installed (`pnpm install`) and imports are correct.

**Issue**: Game doesn't load on hosted URL  
**Solution**: Check that the base path is correct in `vite.config.ts` and that the hosting platform is configured to serve `index.html` for all routes.

**Issue**: Styling looks broken after deployment  
**Solution**: Clear browser cache and ensure CSS files are being served correctly. Check the Network tab in browser DevTools.

**Issue**: Canvas not rendering  
**Solution**: Ensure the canvas element is being created and the browser supports HTML5 Canvas. Check browser console for errors.

## Maintenance

### Regular Updates

- Keep dependencies updated: `pnpm update`
- Monitor for security vulnerabilities: `pnpm audit`
- Test the game regularly after updates.

### Backup & Recovery

- Maintain regular backups of your source code on GitHub.
- Keep a changelog of all changes.
- Tag important releases for easy rollback.

## References

[1] Vite Documentation. (n.d.). *Vitejs.dev*. Retrieved from https://vitejs.dev/

[2] Vercel Documentation. (n.d.). *Vercel.com*. Retrieved from https://vercel.com/docs

[3] Netlify Documentation. (n.d.). *Netlify.com*. Retrieved from https://docs.netlify.com/

[4] GitHub Pages Documentation. (n.d.). *GitHub.com*. Retrieved from https://docs.github.com/en/pages

