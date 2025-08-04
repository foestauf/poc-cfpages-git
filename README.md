# Cloudflare Pages Git Integration POC

This repository demonstrates Cloudflare Pages Git integration with automatic deployments for different branches and pull requests.

## Deployment Environments

### 🟢 Production (`main` branch)
- **Branch**: `main`
- **URL**: Will be assigned by Cloudflare Pages (e.g., `your-project.pages.dev`)
- **Triggers**: Pushes to `main` branch
- **Environment**: Shows green production badge and production-specific content

### 🟡 Staging (`development` branch)  
- **Branch**: `development`
- **URL**: Will be assigned by Cloudflare Pages (e.g., `staging.your-project.pages.dev`)
- **Triggers**: Pushes to `development` branch
- **Environment**: Shows amber staging badge and development environment indicators

### 🟣 PR Previews (feature branches)
- **Branch**: Any branch with open PR
- **URL**: Unique preview URL for each PR (e.g., `abc12345.your-project.pages.dev`)
- **Triggers**: New commits on PR branches
- **Environment**: Shows purple preview badge

## Cloudflare Pages Setup

1. **Connect Repository to Cloudflare Pages**:
   - Go to Cloudflare Dashboard → Pages
   - Click "Create a project" → "Connect to Git"
   - Select this repository

2. **Configure Build Settings**:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/` (leave empty)

3. **Configure Branch Deployments**:
   - **Production branch**: `main`
   - **Preview branches**: All branches (recommended)
   - Enable "Automatic deployments"

4. **Environment Variables** (if needed):
   - Set any required environment variables in Pages settings
   - Variables are automatically available during build

## Local Development

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Repository Structure

```
├── public/
│   └── _redirects          # SPA routing for Cloudflare Pages
├── src/
│   ├── App.tsx            # Main app with environment detection
│   ├── index.tsx          # React entry point
│   └── index.html         # HTML template
├── wrangler.toml          # Cloudflare configuration
├── rsbuild.config.ts      # Build configuration
└── package.json           # Dependencies and scripts
```

## Key Features

- **Environment Detection**: Automatically detects deployment environment based on URL
- **Visual Indicators**: Different colored badges and content for each environment
- **SPA Routing**: Configured with `_redirects` for client-side routing
- **Optimized Builds**: Production-ready builds with Rsbuild

## Testing the POC

1. **Main Branch**: Push to `main` to see production deployment
2. **Development Branch**: Push to `development` to see staging deployment  
3. **PR Previews**: Create a PR from any feature branch to see preview deployment

Each environment will display:
- Environment-specific badge (green/amber/purple)
- Current URL information
- Environment-appropriate messaging

## Wrangler CLI (Optional)

You can also deploy using Wrangler CLI:

```bash
# Install Wrangler globally
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Deploy to production
wrangler pages publish dist --project-name=your-project-name

# Deploy to staging
wrangler pages publish dist --project-name=your-project-name --branch=development
```
