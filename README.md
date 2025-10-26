# Disk Detective

> A powerful Raycast extension to analyze, monitor, and intelligently clean your disk space with safety warnings and detailed information.

![Raycast](https://img.shields.io/badge/Raycast-Extension-red)
![TypeScript](https://img.shields.io/badge/TypeScript-4.x-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

### 💾 Disk Overview
Get a comprehensive view of your disk usage:
- Real-time disk space monitoring
- Visual progress bars with color coding
- Fun, contextual messages based on usage
- Detailed breakdowns per disk

### 🔍 Analyze Disk Usage
Find what's taking up your space:
- Scan and list the top 50 largest files and directories
- Search through common directories (Downloads, Desktop, Documents, etc.)
- Move files to trash directly from the interface
- Fast, efficient scanning

### 🧹 Quick Clean
Intelligently clean your disk with **safety-first approach**:

**Detects and cleans:**
- `node_modules` directories (Node.js dependencies)
- Cache directories (npm, yarn, pnpm, VS Code, Chrome, Homebrew)
- Docker data (images, containers, volumes, build cache)
- Xcode data (DerivedData, Archives, DeviceSupport)

**Safety features:**
- **Safety badges**: Each item is labeled as Safe ✅, Caution ⚠️, or Danger 🚨
- **Detailed information**: Press ⌘+I to see what each item is and what happens if deleted
- **Smart warnings**: Specific alerts for dangerous operations (e.g., Docker volumes with databases)
- **Confirmation dialogs**: Every deletion requires explicit confirmation with context

## Why Disk Detective?

Most disk cleaning tools just show you files. Disk Detective **educates you** about what you're deleting:

- **node_modules** (5GB) → ✅ Safe: Regenerate with `npm install`
- **Docker Images** (15GB) → ⚠️ Caution: Takes time to re-download
- **Docker Volumes** (8GB) → 🚨 Danger: May contain databases!

You make informed decisions, not blind ones.

## Installation

### From Source (Current)

```bash
git clone https://github.com/YOUR_USERNAME/disk-detective-raycast.git
cd disk-detective-raycast
npm install
npm run dev
```

### From Raycast Store (Coming Soon)

Search for "Disk Detective" in Raycast Store (⌘+,)

## Usage

### Quick Clean

1. Open Raycast
2. Search for "Quick Clean"
3. Browse items by category (All, node_modules, Cache, Docker, Xcode)
4. Press **⌘+I** on any item to see detailed information
5. Delete items with **Ctrl+X**

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `⌘+I` | View detailed information |
| `⌘+K` | Open actions panel |
| `Ctrl+X` | Delete selected item |
| `Ctrl+Shift+X` | Delete all items in category |

## Safety System

### Safety Levels

| Level | Description | Examples |
|-------|-------------|----------|
| ✅ **Safe** | Easily regenerable, no risk | node_modules, caches, Xcode DerivedData |
| ⚠️ **Caution** | Regenerable but may take time | Docker images, Xcode archives |
| 🚨 **Danger** | May contain irreplaceable data | Docker volumes (databases) |

### Detailed Information (⌘+I)

Every item provides:
- Description of what it is
- Safety level and explanation
- What happens if you delete it
- How to regenerate it
- Specific warnings when applicable

## Screenshots

_Coming soon_

## Requirements

- macOS 10.15 or later
- Raycast 1.50.0 or later
- Node.js 20+ (for development)

## Development

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Build for production
npm run build

# Lint code
npm run lint

# Fix linting issues
npm run fix-lint
```

## Real-World Impact

On a typical development Mac, Disk Detective can help you reclaim:
- **node_modules**: 10-30GB
- **Docker data**: 10-50GB
- **Xcode data**: 5-20GB
- **Caches**: 2-10GB

**Total potential: 30-100GB** of recoverable space.

## What Makes It Special

1. **Educational**: Teaches you what each item is
2. **Safe**: Robust warning system prevents data loss
3. **Intelligent**: Knows what's dangerous and what's not
4. **Complete**: Handles Docker, Xcode, node_modules, caches
5. **Polished**: Clean UI with attention to detail

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## Roadmap

- [ ] Publish to Raycast Store
- [ ] Add scheduled cleaning
- [ ] More cache types (Gradle, Maven, pip, etc.)
- [ ] Export cleaning reports
- [ ] Custom ignore lists

## License

MIT © Pablo Senabre

## Acknowledgments

Built with ❤️ for the Raycast community.

---

**Keep your disk clean and organized!** 🧹✨
