# GitHub Setup Guide

Quick guide to publish this repository to GitHub.

## Initial Setup

### 1. Create Repository on GitHub

Go to [github.com/new](https://github.com/new) and create a new repository:
- **Name**: `disk-detective-raycast`
- **Description**: "A powerful Raycast extension to analyze and clean disk space with intelligent safety warnings"
- **Visibility**: Public ✅
- **DO NOT** initialize with README, .gitignore, or license (we already have them)

### 2. Initialize Git (if not already done)

```bash
cd /Users/pablosenabre/raycast
git init
git add .
git commit -m "Initial commit: Disk Detective extension"
```

### 3. Connect to GitHub

Replace `YOUR_USERNAME` with your GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/disk-detective-raycast.git
git branch -M main
git push -u origin main
```

## Repository Settings

### Topics/Tags (Recommended)

Add these topics to your repository for discoverability:
- `raycast`
- `raycast-extension`
- `disk-space`
- `disk-cleanup`
- `typescript`
- `macos`
- `productivity`

### About Section

**Description:**
```
A powerful Raycast extension to analyze and clean disk space with intelligent safety warnings. Detects node_modules, Docker, Xcode data, and caches.
```

**Website:**
```
https://raycast.com
```

## Recommended Files Structure

```
disk-detective-raycast/
├── .github/
│   └── workflows/         # CI/CD (future)
├── assets/
│   ├── command-icon.png
│   └── README.md
├── docs/
│   ├── INSTRUCCIONES.md
│   ├── SISTEMA_DE_SEGURIDAD.md
│   └── ...
├── src/
│   ├── analyze-disk.tsx
│   ├── disk-overview.tsx
│   ├── quick-clean.tsx
│   └── utils/
├── .gitignore
├── CONTRIBUTING.md
├── LICENSE
├── package.json
├── README.md
└── tsconfig.json
```

## After Publishing

### Update README.md

Change the installation section to:

```markdown
### From GitHub

\`\`\`bash
git clone https://github.com/YOUR_USERNAME/disk-detective-raycast.git
cd disk-detective-raycast
npm install
npm run dev
\`\`\`
```

### Add Social Preview (Optional but Recommended)

1. Go to Repository Settings → Social preview
2. Upload an image (1280x640px)
3. Shows when sharing on social media

### Enable Discussions (Optional)

Good for Q&A and community feedback before Raycast Store publication.

## Useful Commands

```bash
# Check status
git status

# See changes
git diff

# Add all changes
git add .

# Commit
git commit -m "Your message"

# Push to GitHub
git push

# View remote
git remote -v

# Create new branch
git checkout -b feature/new-feature

# Switch to main
git checkout main
```

## Next Steps

1. Publish to GitHub ✅
2. Share with Raycast team (optional)
3. Gather feedback
4. Add screenshots to `assets/`
5. Publish to Raycast Store with `npm run publish`

## Need Help?

- [GitHub Docs](https://docs.github.com)
- [Git Basics](https://git-scm.com/book/en/v2/Getting-Started-Git-Basics)

