# Contributing to Disk Detective

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/disk-detective-raycast.git`
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b feature/your-feature-name`

## Development Setup

```bash
# Install dependencies
npm install

# Run in development mode with hot reload
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Fix linting issues automatically
npm run fix-lint
```

## Project Structure

```
disk-detective-raycast/
├── src/
│   ├── analyze-disk.tsx      # Disk analysis command
│   ├── disk-overview.tsx     # Disk overview command
│   ├── quick-clean.tsx       # Quick clean command
│   └── utils/
│       ├── diskUtils.ts      # Disk utility functions
│       └── itemInfo.ts       # Safety information database
├── assets/
│   └── command-icon.png      # Extension icon
├── package.json              # Extension manifest
└── tsconfig.json            # TypeScript configuration
```

## Code Style

- Use TypeScript for all new code
- Follow the existing code style (enforced by ESLint)
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

## Adding New Features

### Adding a New Cleanable Item Type

1. Add item information to `src/utils/itemInfo.ts`:

```typescript
export const itemInfoMap: Record<string, ItemInfo> = {
  your_new_type: {
    description: "Description of what this is",
    safetyLevel: "safe" | "caution" | "danger",
    safetyMessage: "Safety explanation",
    whatHappensIfDeleted: "What happens",
    howToRegenerate: "How to regenerate",
    warning: "Optional warning message",
  },
  // ... existing items
};
```

2. Add detection function in `src/utils/diskUtils.ts`:

```typescript
export const findYourNewType = (): FileItem[] => {
  // Your detection logic
};
```

3. Integrate into `src/quick-clean.tsx`:

```typescript
// In loadData function
const yourNewItems = findYourNewType().map(item => 
  ({ ...item, category: "your_category" as CleanCategory })
);
```

### Adding a New Command

1. Create new file: `src/your-command.tsx`
2. Implement using Raycast API components
3. Add to `package.json` commands array:

```json
{
  "name": "your-command",
  "title": "Your Command",
  "subtitle": "Disk Detective",
  "description": "Description",
  "mode": "view"
}
```

## Testing

Before submitting:

1. Test all commands manually
2. Test on different disk configurations
3. Test edge cases (empty results, errors, etc.)
4. Verify safety warnings appear correctly
5. Check that auto-refresh works after deletions

## Commit Guidelines

Use conventional commits:

```
feat: add support for Maven cache detection
fix: correct size calculation for symlinks
docs: update README with new features
style: format code with prettier
refactor: simplify Docker detection logic
test: add tests for itemInfo module
```

## Pull Request Process

1. Update documentation if needed
2. Ensure your code passes linting: `npm run lint`
3. Test thoroughly
4. Create a pull request with:
   - Clear description of changes
   - Screenshots/GIFs if UI changes
   - Reference any related issues

## Safety Guidelines

This extension can delete files, so safety is paramount:

1. **Always** show confirmation dialogs before deletion
2. **Always** display safety information
3. **Never** auto-delete without user consent
4. Test deletion operations in safe environments first
5. Use appropriate safety levels (safe/caution/danger)

## Adding Safety Information

When adding new item types, carefully consider:

- Is it truly safe to delete?
- Can it be regenerated easily?
- Are there any scenarios where deletion is dangerous?
- What warnings should users see?

## Questions or Issues?

- Open an issue for bugs or feature requests
- Use discussions for questions
- Tag @pablosenabre for urgent matters

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on the code, not the person
- Help others learn and grow

Thank you for contributing! 🎉

