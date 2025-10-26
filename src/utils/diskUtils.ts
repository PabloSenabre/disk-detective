import { execSync } from "child_process";
import { statSync, existsSync } from "fs";
import { join } from "path";
import os from "os";

export interface DiskSpace {
  total: number;
  used: number;
  available: number;
  percentage: number;
  filesystem: string;
  mountPoint: string;
}

export interface FileItem {
  path: string;
  size: number;
  name: string;
  isDirectory: boolean;
}

export type SafetyLevel = "safe" | "caution" | "danger";

export interface ItemInfo {
  description: string;
  safetyLevel: SafetyLevel;
  safetyMessage: string;
  whatHappensIfDeleted: string;
  howToRegenerate: string;
  warning?: string;
}

// Fun messages based on disk usage
export const getFunnyMessage = (percentage: number): string => {
  if (percentage < 30) return "🎉 Your disk is happy and spacious! Living its best life.";
  if (percentage < 50) return "😊 Disk looking good! Room to breathe.";
  if (percentage < 70) return "🤔 Getting cozy in here... might want to tidy up soon.";
  if (percentage < 85) return "😰 Whoa there! Time to declutter before things get messy.";
  if (percentage < 95) return "🚨 DANGER ZONE! Your disk is screaming for help!";
  return "💀 CRITICAL! Your disk is basically a hoarder now.";
};

// Get disk space information for all mounted volumes
export const getDiskSpace = (): DiskSpace[] => {
  try {
    const output = execSync('df -H | grep "^/dev/"', { encoding: "utf-8" });
    const lines = output.trim().split("\n");

    return lines.map((line) => {
      const parts = line.split(/\s+/);
      const total = parseFloat(parts[1]) * 1e9;
      const used = parseFloat(parts[2]) * 1e9;
      const available = parseFloat(parts[3]) * 1e9;
      const percentage = parseInt(parts[4].replace("%", ""));

      return {
        total,
        used,
        available,
        percentage,
        filesystem: parts[0],
        mountPoint: parts[8] || parts[5],
      };
    });
  } catch (error) {
    console.error("Error getting disk space:", error);
    return [];
  }
};

// Format bytes to human-readable format
export const formatBytes = (bytes: number, decimals = 2): string => {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB"];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
};

// Create visual progress bar
export const createProgressBar = (percentage: number, length = 20): string => {
  const filled = Math.round((percentage / 100) * length);
  const empty = length - filled;

  let color = "🟢";
  if (percentage > 85) color = "🔴";
  else if (percentage > 70) color = "🟠";
  else if (percentage > 50) color = "🟡";

  return color + " " + "█".repeat(filled) + "░".repeat(empty) + ` ${percentage}%`;
};

// Get directory size (non-recursive for speed)
export const getDirectorySize = (dirPath: string): number => {
  try {
    if (!existsSync(dirPath)) return 0;

    const output = execSync(`du -sk "${dirPath}" 2>/dev/null | cut -f1`, {
      encoding: "utf-8",
      timeout: 5000,
    });

    return parseInt(output.trim()) * 1024; // Convert KB to bytes
  } catch (error) {
    return 0;
  }
};

// Find large files in a directory
export const findLargeFiles = (
  dirPath: string,
  minSize: number = 100 * 1024 * 1024, // 100MB default
  maxDepth: number = 3
): FileItem[] => {
  try {
    const output = execSync(
      `find "${dirPath}" -type f -size +${Math.floor(minSize / 1024)}k -maxdepth ${maxDepth} 2>/dev/null | head -100`,
      {
        encoding: "utf-8",
        timeout: 10000,
      }
    );

    const files = output
      .trim()
      .split("\n")
      .filter((f) => f)
      .map((path) => {
        try {
          const stats = statSync(path);
          return {
            path,
            size: stats.size,
            name: path.split("/").pop() || path,
            isDirectory: false,
          };
        } catch {
          return null;
        }
      })
      .filter((f): f is FileItem => f !== null);

    return files.sort((a, b) => b.size - a.size);
  } catch (error) {
    return [];
  }
};

// Scan common directories for space hogs
export const scanCommonDirectories = (): FileItem[] => {
  const homeDir = os.homedir();
  const commonDirs = [
    join(homeDir, "Downloads"),
    join(homeDir, "Desktop"),
    join(homeDir, "Documents"),
    join(homeDir, "Movies"),
    join(homeDir, "Music"),
    join(homeDir, "Pictures"),
    join(homeDir, "Library", "Caches"),
    "/Applications",
    "/Library",
  ];

  const results: FileItem[] = [];

  for (const dirPath of commonDirs) {
    if (!existsSync(dirPath)) continue;

    try {
      const size = getDirectorySize(dirPath);
      if (size > 0) {
        results.push({
          path: dirPath,
          size,
          name: dirPath.split("/").pop() || dirPath,
          isDirectory: true,
        });
      }
    } catch (error) {
      console.error(`Error scanning ${dirPath}:`, error);
    }
  }

  return results.sort((a, b) => b.size - a.size);
};

// Find node_modules directories
export const findNodeModules = (searchPath?: string): FileItem[] => {
  const baseDir = searchPath || os.homedir();

  try {
    const output = execSync(`find "${baseDir}" -name "node_modules" -type d -maxdepth 5 2>/dev/null | head -50`, {
      encoding: "utf-8",
      timeout: 15000,
    });

    const dirs = output
      .trim()
      .split("\n")
      .filter((d) => d)
      .map((path) => {
        const size = getDirectorySize(path);
        return {
          path,
          size,
          name: "node_modules",
          isDirectory: true,
        };
      })
      .filter((d) => d.size > 0);

    return dirs.sort((a, b) => b.size - a.size);
  } catch (error) {
    return [];
  }
};

// Find cache directories
export const findCacheDirectories = (): FileItem[] => {
  const homeDir = os.homedir();
  const cacheDirs = [
    join(homeDir, "Library", "Caches"),
    join(homeDir, ".npm"),
    join(homeDir, ".cache"),
    join(homeDir, ".yarn", "cache"),
    join(homeDir, ".pnpm-store"),
    join(homeDir, "Library", "Application Support", "Code", "Cache"),
    join(homeDir, "Library", "Application Support", "Code", "CachedData"),
    join(homeDir, "Library", "Application Support", "Google", "Chrome", "Default", "Cache"),
    join(homeDir, "Library", "Caches", "Homebrew"),
  ];

  const results: FileItem[] = [];

  for (const dirPath of cacheDirs) {
    if (!existsSync(dirPath)) continue;

    try {
      const size = getDirectorySize(dirPath);
      if (size > 0) {
        results.push({
          path: dirPath,
          size,
          name: dirPath.split("/").slice(-2).join("/"),
          isDirectory: true,
        });
      }
    } catch (error) {
      console.error(`Error scanning ${dirPath}:`, error);
    }
  }

  return results.sort((a, b) => b.size - a.size);
};

// Find Docker data
export const findDockerData = (): FileItem[] => {
  const homeDir = os.homedir();
  const dockerPaths = [
    join(homeDir, "Library", "Containers", "com.docker.docker", "Data"),
    join(homeDir, "Library", "Containers", "com.docker.docker", "Data", "vms"),
    "/var/lib/docker", // Linux path (if accessible)
  ];

  const results: FileItem[] = [];

  // First, check if Docker is installed
  try {
    execSync("which docker", { encoding: "utf-8" });
  } catch {
    return []; // Docker not installed
  }

  // Check Docker disk usage via CLI (more accurate)
  try {
    const output = execSync("docker system df --format '{{.Type}},{{.Size}}' 2>/dev/null", {
      encoding: "utf-8",
      timeout: 5000,
    });

    const lines = output.trim().split("\n");
    for (const line of lines) {
      const [type, sizeStr] = line.split(",");
      if (sizeStr && sizeStr !== "0B") {
        // Parse Docker's size format (e.g., "1.5GB")
        const match = sizeStr.match(/([0-9.]+)([KMGT]?B)/);
        if (match) {
          const value = parseFloat(match[1]);
          const unit = match[2];
          let bytes = value;

          switch (unit) {
            case "KB":
              bytes *= 1024;
              break;
            case "MB":
              bytes *= 1024 * 1024;
              break;
            case "GB":
              bytes *= 1024 * 1024 * 1024;
              break;
            case "TB":
              bytes *= 1024 * 1024 * 1024 * 1024;
              break;
          }

          results.push({
            path: `docker-${type.toLowerCase()}`,
            size: bytes,
            name: `Docker ${type}`,
            isDirectory: true,
          });
        }
      }
    }
  } catch (error) {
    // If docker command fails, fall back to directory scanning
    for (const dirPath of dockerPaths) {
      if (!existsSync(dirPath)) continue;

      try {
        const size = getDirectorySize(dirPath);
        if (size > 0) {
          results.push({
            path: dirPath,
            size,
            name: "Docker Data",
            isDirectory: true,
          });
        }
      } catch (error) {
        console.error(`Error scanning ${dirPath}:`, error);
      }
    }
  }

  return results.sort((a, b) => b.size - a.size);
};

// Find Xcode derived data and archives
export const findXcodeData = (): FileItem[] => {
  const homeDir = os.homedir();
  const xcodePaths = [
    join(homeDir, "Library", "Developer", "Xcode", "DerivedData"),
    join(homeDir, "Library", "Developer", "Xcode", "Archives"),
    join(homeDir, "Library", "Developer", "Xcode", "iOS DeviceSupport"),
  ];

  const results: FileItem[] = [];

  for (const dirPath of xcodePaths) {
    if (!existsSync(dirPath)) continue;

    try {
      const size = getDirectorySize(dirPath);
      if (size > 0) {
        results.push({
          path: dirPath,
          size,
          name: dirPath.split("/").pop() || dirPath,
          isDirectory: true,
        });
      }
    } catch (error) {
      console.error(`Error scanning ${dirPath}:`, error);
    }
  }

  return results.sort((a, b) => b.size - a.size);
};

// Get emoji for file type
export const getFileEmoji = (item: FileItem): string => {
  if (item.name.includes("node_modules")) return "📦";
  if (item.name.includes("Docker")) return "🐳";
  if (item.name.includes("Xcode") || item.name.includes("DerivedData")) return "🔨";
  if (item.name.includes("Cache") || item.name.includes("cache")) return "🗑️";
  if (item.name.includes("Homebrew")) return "🍺";
  if (item.name.includes("Download")) return "⬇️";
  if (item.name.includes("Desktop")) return "🖥️";
  if (item.name.includes("Document")) return "📄";
  if (item.name.includes("Movies") || item.name.includes("Video")) return "🎬";
  if (item.name.includes("Music") || item.name.includes("Audio")) return "🎵";
  if (item.name.includes("Pictures") || item.name.includes("Photo")) return "🖼️";
  if (item.name.includes("Application")) return "⚙️";
  if (item.isDirectory) return "📁";
  return "📄";
};

